/**
 * db-upsert.ts — idempotent, non-destructive ingestion of a normalised doc
 * record (from doc-to-rows.ts) into the database via the TypeORM repository /
 * EntityManager API.
 *
 * Two masks enforce the ADR §3.3 boundary:
 *   - 'all'  (first seed): writes both [SRC] and [ÉDIT] columns, but NEVER
 *            overwrites a row whose `edited_by_user` lock is set.
 *   - 'src'  (re-sync):   writes ONLY [SRC] columns. [ÉDIT] is untouched by
 *            construction — they are never in the UPDATE set.
 *
 * Reconciliation per collection: match existing rows by their natural key,
 * insert new ones, update only changed (masked) columns, and flag rows whose
 * source counterpart vanished via `orphaned_at` (never hard-delete). Re-appearing
 * rows are un-orphaned. Everything runs inside the caller's transaction
 * (the EntityManager passed in by dataSource.transaction()).
 */

import type { EntityManager } from 'typeorm'
import { In, IsNull } from 'typeorm'

import { DocEntry, DocExample, DocRelation } from '../src/server/db/entities/index.ts'
import { borrowDescription } from '../src/utils/jsdoc-borrow.util.ts'
import { NULL_KEY, ENTRY_SRC, ENTRY_EDIT, CHILD_SPECS, SEED_COLLECTIONS, SRC_COLLECTIONS } from '../src/consts/doc-upsert.const.ts'

const blankCounts = () => ({ created: 0, updated: 0, unchanged: 0, orphaned: 0 })

function bump (acc, c) {
    acc.created += c.created; acc.updated += c.updated
    acc.unchanged += c.unchanged; acc.orphaned += c.orphaned
}

/**
 * Stable, key-sorted JSON so jsonb round-trips (pg reorders keys) compare equal.
 * Mirrors JSON.stringify semantics: undefined-valued object keys are dropped,
 * undefined array elements become null.
 */
function stableStringify (v) {
    if (v === undefined) return undefined
    if (v === null || typeof v !== 'object') return JSON.stringify(v)
    if (Array.isArray(v)) {
        return '[' + v.map(x => { const s = stableStringify(x); return s === undefined ? 'null' : s }).join(',') + ']'
    }
    const parts = []
    for (const k of Object.keys(v).sort()) {
        const s = stableStringify(v[k])
        if (s !== undefined) parts.push(JSON.stringify(k) + ':' + s)
    }
    return '{' + parts.join(',') + '}'
}

/** jsonb is compared as a canonical (key-sorted) string. */
function norm (col, v) {
    if (v === undefined) return null
    if (col === 'kind_extra') return v === null ? null : stableStringify(v)
    return v
}

function keyOf (row, cols) {
    return cols.map(c => {
        const v = row[c]
        return (v === null || v === undefined) ? NULL_KEY : String(v)
    }).join('')
}

/** Build a patch of only the masked columns that actually differ. */
function diffPatch (row, existing, cols) {
    const patch = {}
    for (const col of cols) {
        if (norm(col, row[col]) !== norm(col, existing[col])) {
            patch[col] = row[col] === undefined ? null : row[col]
        }
    }
    return patch
}

/** Row payload for INSERT (entry_id + all key/src/edit columns the spec knows). */
function insertPayload (row, cols, entryId) {
    const out = { entry_id: entryId }
    for (const col of cols) out[col] = row[col] === undefined ? null : row[col]
    return out
}

/**
 * Upsert the doc_entry row. Returns { id, counts }.
 * On 'all' mask, a locked entry only gets its [SRC] columns refreshed.
 *
 * `srcCols` narrows the [SRC] set for one re-sync. It applies to the UPDATE
 * only — an INSERT always writes every column the record carries, so a
 * never-seen entry still lands complete. This is what lets a family declare
 * "I can derive the name and the source file, but the signature in this table
 * is hand-written prose I must not touch".
 */
async function upsertEntry (manager, entry, mask, srcCols = ENTRY_SRC, borrowed?: Set<string>) {
    const counts = blankCounts()
    const existing = await manager.findOne(DocEntry, { where: { kind: entry.kind, slug: entry.slug } })

    if (!existing) {
        const payload = { kind: entry.kind, slug: entry.slug }
        for (const col of [...ENTRY_SRC, ...ENTRY_EDIT]) payload[col] = entry[col] === undefined ? null : entry[col]
        Object.assign(payload, borrowDescription(payload, entry.jsdoc, borrowed))
        const res = await manager.insert(DocEntry, payload)
        counts.created++
        return { id: res.identifiers[0].id, counts }
    }

    const locked = mask === 'all' && existing.edited_by_user
    const cols = (mask === 'src' || locked) ? srcCols : [...ENTRY_SRC, ...ENTRY_EDIT]
    const patch = diffPatch(entry, existing, cols)
    Object.assign(patch, borrowDescription(existing, entry.jsdoc, borrowed))
    if (existing.orphaned_at !== null) patch.orphaned_at = null

    if (Object.keys(patch).length) {
        await manager.update(DocEntry, { id: existing.id }, patch)
        counts.updated++
    } else {
        counts.unchanged++
    }
    return { id: existing.id, counts }
}

/**
 * Reconcile one child collection for an entry.
 * `scope` (relations only) restricts the existing rows, so a re-sync that owns only
 * `extends` edges never orphans curated used_by/related.
 */
async function reconcile (manager, specName, entryId, rows, mask, scope?: { rel_type: string, computed?: boolean }, borrowed?: Set<string>) {
    const spec = CHILD_SPECS[specName]
    const counts = blankCounts()
    const cols = [...spec.key, ...spec.src, ...spec.edit]

    // `computed` is NOT NULL and absent from most records.
    if (specName === 'relations') rows = rows.map(r => ({ ...r, computed: r.computed === true }))

    const where = { entry_id: entryId, ...scope }
    const existingRows = await manager.find(spec.entity, { where })
    const existingByKey = new Map(existingRows.map(r => [keyOf(r, spec.key), r]))
    const seen = new Set()

    // Collapse rows that share a natural key (e.g. an interface that extends
    // Omit<…> twice → one 'Omit' edge). Keeping the first is non-lossy: the
    // colliding rows are indistinguishable by their identity columns.
    const deduped = []
    const dedupSeen = new Set()
    for (const row of rows) {
        const k = keyOf(row, spec.key)
        if (dedupSeen.has(k)) continue
        dedupSeen.add(k)
        deduped.push(row)
    }
    rows = deduped

    for (const row of rows) {
        const k = keyOf(row, spec.key)
        seen.add(k)
        const ex = existingByKey.get(k)
        if (!ex) {
            const payload = insertPayload(row, cols, entryId)
            await manager.insert(spec.entity, { ...payload, ...borrowDescription(payload, row.jsdoc, borrowed) })
            counts.created++
            continue
        }
        const locked = mask === 'all' && ex.edited_by_user
        const writable = (mask === 'src' || locked) ? spec.src : [...spec.src, ...spec.edit]
        const patch = diffPatch(row, ex, writable)
        Object.assign(patch, borrowDescription(ex, row.jsdoc, borrowed))
        // A hand-written relation never becomes a computed one.
        if ((ex as Partial<DocRelation>).computed === false) delete patch.computed
        if (spec.orphan && ex.orphaned_at !== null) patch.orphaned_at = null
        if (Object.keys(patch).length) {
            await manager.update(spec.entity, { id: ex.id }, patch)
            counts.updated++
        } else {
            counts.unchanged++
        }
    }

    // Rows present in DB but absent from the source → orphan (never delete).
    for (const [k, ex] of existingByKey) {
        if (seen.has(k)) continue
        if (spec.orphan && ex.orphaned_at === null && !(spec.keepEdited && ex.edited_by_user)) {
            await manager.update(spec.entity, { id: ex.id }, { orphaned_at: new Date() })
            counts.orphaned++
        }
    }
    return counts
}

/**
 * The examples of an entry are REPLACED by the source ones (JSDoc `@example`, #602): same position is updated in
 * place, a missing position is inserted, a surplus position is orphaned. A row written in /admin (`edited_by_user`)
 * is left as is. Called only when the source has at least one example, so an entry whose JSDoc carries none keeps
 * the curated rows of the seed.
 */
async function replaceExamples (manager: EntityManager, entryId: string, rows) {
    const counts = blankCounts()
    const existing = new Map((await manager.find(DocExample, { where: { entry_id: entryId } })).map(r => [r.position, r]))
    for (const row of rows) {
        const ex = existing.get(row.position)
        if (!ex) {
            await manager.insert(DocExample, { entry_id: entryId, ...row })
            counts.created++
            continue
        }
        existing.delete(row.position)
        const patch = ex.edited_by_user ? {} : diffPatch(row, ex, ['title_key', 'title_fallback', 'code', 'lang'])
        if (!ex.edited_by_user && ex.orphaned_at !== null) patch.orphaned_at = null
        if (Object.keys(patch).length) {
            await manager.update(DocExample, { id: ex.id }, patch)
            counts.updated++
        } else {
            counts.unchanged++
        }
    }
    for (const ex of existing.values()) {
        if (ex.edited_by_user || ex.orphaned_at !== null) continue
        await manager.update(DocExample, { id: ex.id }, { orphaned_at: new Date() })
        counts.orphaned++
    }
    return counts
}

/**
 * `kind_extra.symbols` — the other exported symbols of a composable file (#602 #603 #604) — is owned by the extraction:
 * it is replaced as a whole, and absent when the file exports nothing else. The other keys of `kind_extra` are curated
 * (`consumedInterfaces`) and are carried over untouched.
 */
async function syncSymbols (manager: EntityManager, entryId: string, symbols?: unknown[]) {
    const counts = blankCounts()
    const existing = await manager.findOneByOrFail(DocEntry, { id: entryId })
    const { symbols: _old, ...rest } = (existing.kind_extra ?? {}) as Record<string, unknown>
    const next = symbols?.length ? { ...rest, symbols } : rest
    const value = Object.keys(next).length ? next : null
    if (norm('kind_extra', value) === norm('kind_extra', existing.kind_extra)) { counts.unchanged++; return counts }
    await manager.update(DocEntry, { id: entryId }, { kind_extra: value })
    counts.updated++
    return counts
}

/**
 * Ingest a full record (first seed): entry + every collection, mask 'all'.
 * Returns aggregated counts.
 */
export async function ingestFull (manager: EntityManager, record) {
    const total = blankCounts()
    const { id, counts } = await upsertEntry(manager, record.entry, 'all')
    bump(total, counts)
    for (const name of SEED_COLLECTIONS) {
        bump(total, await reconcile(manager, name, id, record[name] ?? [], 'all'))
    }
    return total
}

/**
 * #2125 — the computed `used_by` edges of a type or an enum. A hand-written edge to a component wins, whatever its prop
 * (no computed one is added), and a component the catalogue does not list gets no edge.
 */
async function syncPropConsumers (manager: EntityManager, entryId: string, relations: Partial<DocRelation>[]) {
    const manual = await manager.find(DocRelation, { where: { entry_id: entryId, rel_type: 'used_by', computed: false } })
    const components = await manager.find(DocEntry, { where: { kind: 'component' } })
    const catalogued = new Set(components.filter(c => c.orphaned_at === null).map(c => c.slug))
    const written = new Set(manual.map(r => r.to_slug))
    const first = Math.max(-1, ...manual.map(r => r.position)) + 1
    const rows = relations
        .filter(r => r.rel_type === 'used_by' && catalogued.has(r.to_slug!) && !written.has(r.to_slug!))
        .map((r, i) => ({ ...r, computed: true, position: first + i }))
    return reconcile(manager, 'relations', entryId, rows, 'src', { rel_type: 'used_by', computed: true })
}

/**
 * Ingest structural facts only (re-sync): entry [SRC] + the [SRC] collections,
 * plus `extends` relation edges. Editorial collections are left untouched.
 *
 * `opts.entryCols` and `opts.collections` narrow what this run claims to own.
 * ⛔ A collection left OUT of the list is not merely skipped — it is protected:
 * reconciling a collection with an empty array ORPHANS every row in it. That is
 * the whole reason the lists are per-family rather than global. A directive's
 * `args` / `modifiers`, or a component's `values`, are curated rows no
 * extractor produces; passing them through an empty reconcile would erase them
 * on the first run.
 *
 * `opts.relations` does the same for the `extends` edges, which only the
 * interface family owns.
 */
export async function ingestSrc (manager: EntityManager, record, opts: {
    entryCols?: string[]
    collections?: string[]
    relations?: boolean
    examples?: boolean
    consumers?: boolean
    symbols?: boolean
    /** `used_by` edges computed from the component props (#2125), reconciled apart from the hand-written ones. */
    usedByProps?: boolean
    /** Fingerprints of the texts borrowed from the JSDoc; without it, no description is filled (#1687). */
    borrowed?: Set<string>
} = {}) {
    const total = blankCounts()
    const { id, counts } = await upsertEntry(manager, record.entry, 'src', opts.entryCols ?? ENTRY_SRC, opts.borrowed)
    bump(total, counts)
    if (opts.examples) bump(total, await replaceExamples(manager, id, record.examples ?? []))
    for (const name of opts.collections ?? SRC_COLLECTIONS) {
        bump(total, await reconcile(manager, name, id, record[name] ?? [], 'src', undefined, opts.borrowed))
    }
    if (opts.relations ?? true) {
        const extendsRels = (record.relations ?? []).filter(r => r.rel_type === 'extends')
        bump(total, await reconcile(manager, 'relations', id, extendsRels, 'src', { rel_type: 'extends' }))
    }
    if (opts.symbols) bump(total, await syncSymbols(manager, id, record.entry.kind_extra?.symbols))
    if (opts.consumers) {
        // Computed `used_by` edges (#602): scoped to that rel_type, so the curated `related` edges are never orphaned.
        const usedBy = (record.relations ?? []).filter(r => r.rel_type === 'used_by')
        bump(total, await reconcile(manager, 'relations', id, usedBy, 'src', { rel_type: 'used_by' }))
    }
    if (opts.usedByProps) bump(total, await syncPropConsumers(manager, id, record.relations ?? []))
    return total
}

/**
 * The slug an extracted symbol must be ingested under (#1772). A composable's slug comes from its FILE name, so a
 * renamed file would add an empty twin next to the curated row, which kept the old slug and has no `source_file`.
 * When the symbol's own slug has no row, and exactly one row of the same kind and name exists that either has no
 * `source_file` yet or already holds this symbol's file, and whose slug the extraction did not produce itself, that
 * row IS the symbol: it is ingested under its slug and gains the file.
 */
export async function adoptRenamedSlug (manager: EntityManager, kind: string, symbol: { slug: string, name: string, sourceFile?: string }, seenSlugs: Set<string>): Promise<string> {
    if (await manager.findOne(DocEntry, { where: { kind, slug: symbol.slug } })) return symbol.slug
    const candidates = (await manager.find(DocEntry, { where: { kind, name: symbol.name } }))
        .filter(row => (!row.source_file || row.source_file === symbol.sourceFile) && !seenSlugs.has(row.slug))
    return candidates.length === 1 ? candidates[0].slug : symbol.slug
}

/**
 * Flag every entry of `kind` whose slug the re-sync did NOT see — the symbol
 * was deleted from the design system but the catalogue still announces it.
 * Soft-delete only, like every other reconciliation here: `orphaned_at` is set,
 * the row and its curated prose survive, and `upsertEntry` clears the flag by
 * itself if the symbol ever comes back.
 *
 * ⛔ Scoped to one kind per call, and only for the families whose extractor
 * enumerates the WHOLE family. A partial extractor would orphan everything it
 * cannot see.
 */
export async function orphanMissingEntries (manager: EntityManager, kind: string, seenSlugs: Set<string>) {
    const rows = await manager.find(DocEntry, { where: { kind } })
    let orphaned = 0
    for (const row of rows) {
        if (seenSlugs.has(row.slug) || row.orphaned_at !== null) continue
        await manager.update(DocEntry, { id: row.id }, { orphaned_at: new Date() })
        orphaned++
    }
    return orphaned
}

/**
 * Hard-deletes the `component` entries of INTERNAL_COMPONENTS (#1287). Orphaning is not enough: the
 * soft-flagged rows are still carried by `pg_dump` into db-seed.sql and re-seeded, so an internal
 * sub-part would keep surfacing in the DB-fed menus. `slugs` come from the DS list, never from the DB.
 */
export async function deleteInternalComponentEntries (manager: EntityManager, slugs: string[]) {
    if (!slugs.length) return 0
    // Relations pointing AT a purged entry would dangle (curated ones are never re-synced).
    await manager.delete(DocRelation, { to_kind: 'component', to_slug: In(slugs) })
    const res = await manager.delete(DocEntry, { kind: 'component', slug: In(slugs) })
    return res.affected ?? 0
}

/**
 * Settles every link of the catalogue that points at nothing (#1353). Run once, AFTER all families
 * are synced, because a relation can target any family.
 *
 *   • relation whose target is unresolved but whose `to_name` names exactly one live entry → the
 *     target is written (`to_kind` + `to_slug`). Curated `used_by` rows carry a name and no slug.
 *   • relation with a `to_slug` that no live entry has → soft-orphaned (the target was deleted or
 *     renamed; the same rule every other reconciliation here applies).
 *   • relation with no slug and no matching entry stays: a text-only mention (`color.util.ts`).
 *   • `parent_slug` naming no live entry of the same kind → cleared (a family directory without a
 *     homonymous head component, e.g. `Grids/`), unless the entry has no category (see below).
 *
 * Rows an editor locked (`edited_by_user`) are never touched.
 */
export async function settleCatalogueLinks (manager: EntityManager) {
    const entries = await manager.find(DocEntry, { where: { orphaned_at: IsNull() } })
    const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
    const bySlug = new Map<string, Set<string>>()
    const byName = new Map<string, DocEntry[]>()
    const byNorm = new Map<string, DocEntry[]>()
    const push = (m: Map<string, DocEntry[]>, k: string, e: DocEntry) => m.set(k, [...(m.get(k) ?? []), e])
    for (const e of entries) {
        bySlug.set(e.slug, (bySlug.get(e.slug) ?? new Set()).add(e.kind))
        push(byName, e.name, e)
        push(byNorm, norm(e.name), e)
    }

    const out = { resolved: 0, orphaned: 0, textOnly: 0, parentsCleared: 0 }
    const relations = await manager.find(DocRelation, { where: { orphaned_at: IsNull(), edited_by_user: false } })
    for (const r of relations) {
        const kinds = r.to_slug ? bySlug.get(r.to_slug) : undefined
        if (kinds && (!r.to_kind || kinds.has(r.to_kind))) continue

        // A component is catalogued without its `Origam` prefix (`Blockquote`), a mention carries it (`OrigamBlockquote`).
        const bare = r.to_name?.startsWith('Origam') ? byNorm.get(norm(r.to_name.slice(6)))?.filter(e => e.kind === 'component') : undefined
        const named = r.to_name ? (byName.get(r.to_name) ?? byNorm.get(norm(r.to_name)) ?? bare ?? []) : []
        if (named.length === 1) {
            await manager.update(DocRelation, { id: r.id }, { to_kind: named[0].kind, to_slug: named[0].slug })
            out.resolved++
        } else if (r.to_slug) {
            await manager.update(DocRelation, { id: r.id }, { orphaned_at: new Date() })
            out.orphaned++
        } else {
            out.textOnly++
        }
    }

    for (const e of entries) {
        if (!e.parent_slug || bySlug.get(e.parent_slug)?.has(e.kind)) continue
        // An entry with no category is not in the index; the family pointer is what keeps it out of the main
        // prev/next sequence (it would otherwise be queued at the tail and break "prev/next == index").
        // It is a data gap to fill (category), not a link to drop.
        if (!e.category) continue
        await manager.update(DocEntry, { id: e.id }, { parent_slug: null })
        out.parentsCleared++
    }
    return out
}
