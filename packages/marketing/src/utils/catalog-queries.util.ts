/**
 * catalog-queries.ts — lectures de base partagées par les routes
 * /api/reference/** qui ordonnent ou relient le catalogue (#1032).
 *
 * Tout passe par TypeORM (`useDb()`), jamais par un client SQL à part.
 */

import { DocEntry, DocRelation } from '../server/db/entities'
import { CROSS_FAMILY_REL_TYPES, SOURCE_BASENAME_SQL } from '../consts/catalog-neighbours.const'
import { CATALOG_DERIVED_CATEGORY_KINDS } from '../consts/catalog-api-category.const'
import { CATALOG_MEASURED_KINDS, CATALOG_VALUES_LIMIT } from '../consts/catalog-tile.const'
import { DOC_KINDS } from '../consts/db.const'
import type {
    ICatalogNeighbourLink,
    ICatalogRelatedGroup,
    ICatalogSequenceRow,
    IResolvedTarget,
} from '../interfaces/catalog-neighbours.interface'
import type { ICatalogMeasures, IUsedByRelation } from '../interfaces/catalog-tile.interface'
import type { TReferenceKind } from '../types/api-reference.type'
import { buildCategoryRows, resolveEntryCategory } from './catalog-category.util'
import { distinctComponents } from './catalog-tile.util'

/**
 * Groupes d'une catégorie, dans l'ordre de Postgres — la requête EXACTE que
 * sert `/api/reference/categories/:kind`, extraite ici pour que l'index et la
 * navigation prev / next lisent le même ordre.
 */
export async function fetchCategoryOrder (db: any, kind: string): Promise<string[]> {
    // Composables et listes API : la catégorie affichée est dérivée (#1733), l'ordre est celui des tuiles de la bande.
    if (CATALOG_DERIVED_CATEGORY_KINDS.includes(kind)) {
        return buildCategoryRows(kind as TReferenceKind, (await fetchEffectiveCategories(db, kind)).get(kind) ?? []).map(r => r.key)
    }

    const rows: Array<{ category: string }> = await db.query(
        `SELECT DISTINCT category
         FROM public.doc_entry
         WHERE kind = $1
           AND category IS NOT NULL
           AND category <> ''
           AND orphaned_at IS NULL
         ORDER BY category ASC`,
        [kind],
    )

    return rows.map(r => r.category)
}

/** Lignes d'une catégorie, dans l'ordre du catalogue (`ORDER BY name`). */
export async function fetchCatalogRows (db: any, kind: string): Promise<ICatalogSequenceRow[]> {
    const rows: ICatalogSequenceRow[] = await db
        .getRepository(DocEntry)
        .createQueryBuilder('e')
        .select(['e.id', 'e.slug', 'e.name', 'e.category', 'e.domain', 'e.parent_slug', 'e.description_key', 'e.description_fallback'])
        .where('e.kind = :kind', { kind })
        .andWhere('e.orphaned_at IS NULL')
        .orderBy('e.name', 'ASC')
        .getMany()

    if (!CATALOG_DERIVED_CATEGORY_KINDS.includes(kind)) return rows

    // Même lecture que l'index : la catégorie effective, pas la catégorie source.
    const componentCategories = await fetchComponentCategoryMap(db)
    const soleUsers = await fetchSoleComponentUsers(db)

    return rows.map(row => ({ ...row, category: resolveEntryCategory(kind, { ...row, soleUser: soleUsers.get(row.id ?? '') }, componentCategories) || null }))
}

/** Slugs des membres de famille d'un composant, dans l'ordre `position`. */
export async function fetchFamilyOrder (db: any, parentSlug: string): Promise<string[]> {
    const rels: Array<{ to_slug: string | null }> = await db
        .getRepository(DocRelation)
        .createQueryBuilder('r')
        .innerJoin(DocEntry, 'p', 'p.id = r.entry_id')
        .where('p.kind = :kind AND p.slug = :slug', { kind: 'component', slug: parentSlug })
        .andWhere('r.rel_type = :rt', { rt: 'family' })
        .andWhere('r.orphaned_at IS NULL')
        .orderBy('r.position', 'ASC')
        .getMany()

    return rels.map(r => r.to_slug).filter((s): s is string => !!s)
}

/**
 * Résout des noms de relation (`OrigamBtn`, `useColor`, `date.util`) vers une
 * entrée, de façon EXACTE : le nom doit égaler le `name` de l'entrée OU le nom
 * de son fichier source sans extension. Une correspondance multiple est une
 * ambiguïté : on ne résout pas (jamais de lien deviné).
 */
async function resolveNames (db: any, names: string[]): Promise<Map<string, IResolvedTarget>> {
    const out = new Map<string, IResolvedTarget>()

    if (names.length === 0) return out

    const rows: Array<IResolvedTarget & { ident: string }> = await db.query(
        `SELECT e.kind, e.slug, e.name, e.name AS ident
         FROM public.doc_entry e
         WHERE e.orphaned_at IS NULL AND e.name = ANY($1)
         UNION
         SELECT e.kind, e.slug, e.name, ${SOURCE_BASENAME_SQL} AS ident
         FROM public.doc_entry e
         WHERE e.orphaned_at IS NULL AND e.source_file IS NOT NULL
           AND ${SOURCE_BASENAME_SQL} = ANY($1)`,
        [names],
    )

    const byIdent = new Map<string, IResolvedTarget[]>()

    for (const row of rows) {
        const list = byIdent.get(row.ident) ?? []

        if (!list.some(t => t.kind === row.kind && t.slug === row.slug)) {
            list.push({ kind: row.kind, slug: row.slug, name: row.name })
        }

        byIdent.set(row.ident, list)
    }

    for (const [ident, list] of byIdent) {
        const only = list[0]

        if (list.length === 1 && only) out.set(ident, only)
    }

    return out
}

/**
 * Entrées des AUTRES catégories reliées à la fiche, depuis les relations
 * STOCKÉES seulement — dans les deux sens :
 *   - direct  : les relations de la fiche (interface → composants qu'elle sert);
 *   - inverse : les relations des autres fiches qui la visent (composant ←
 *     interfaces / types / enums / constantes / directives qui le servent).
 * Une relation sans cible résoluble est ignorée : pas de lien, pas d'invention.
 */
export async function fetchRelatedGroups (
    db: any,
    kind: TReferenceKind,
    entry: { id: string; slug: string; name: string; source_file: string | null },
): Promise<ICatalogRelatedGroup[]> {
    const relRepo = db.getRepository(DocRelation)
    const found = new Map<string, ICatalogNeighbourLink & { kind: string }>()

    const add = (target: { kind: string; slug: string; name: string }) => {
        if (target.kind === kind) return
        found.set(`${target.kind}:${target.slug}`, target)
    }

    // ── Sens direct ───────────────────────────────────────────────────────
    const direct: any[] = await relRepo
        .createQueryBuilder('r')
        .where('r.entry_id = :id', { id: entry.id })
        .andWhere('r.rel_type IN (:...types)', { types: CROSS_FAMILY_REL_TYPES })
        .andWhere('r.orphaned_at IS NULL')
        .getMany()

    const unresolved = [...new Set(direct.filter(r => !r.to_kind && r.to_name).map(r => r.to_name as string))]
    const byName = await resolveNames(db, unresolved)

    const typed = direct.filter(r => r.to_kind && r.to_slug)
    const typedEntries: any[] = typed.length > 0
        ? await db
            .getRepository(DocEntry)
            .createQueryBuilder('e')
            .select(['e.kind', 'e.slug', 'e.name'])
            .where('e.orphaned_at IS NULL')
            .andWhere('e.slug IN (:...slugs)', { slugs: [...new Set(typed.map(r => r.to_slug))] })
            .getMany()
        : []
    const typedIndex = new Map(typedEntries.map(e => [`${e.kind}:${e.slug}`, e]))

    for (const rel of direct) {
        if (rel.to_kind && rel.to_slug) {
            const hit = typedIndex.get(`${rel.to_kind}:${rel.to_slug}`)

            if (hit) add(hit)
        } else if (rel.to_name) {
            const hit = byName.get(rel.to_name)

            if (hit) add(hit)
        }
    }

    // ── Sens inverse ──────────────────────────────────────────────────────
    const identifiers = [entry.name]
    const basename = entry.source_file?.split('/').pop()?.replace(/\.[^./]+$/, '')

    if (basename) identifiers.push(basename)

    const inverse: any[] = await relRepo
        .createQueryBuilder('r')
        .innerJoin(DocEntry, 's', 's.id = r.entry_id AND s.orphaned_at IS NULL')
        .addSelect(['s.kind', 's.slug', 's.name'])
        .where('r.rel_type IN (:...types)', { types: CROSS_FAMILY_REL_TYPES })
        .andWhere('r.orphaned_at IS NULL')
        .andWhere('s.kind <> :own', { own: kind })
        .andWhere(
            '((r.to_kind = :kind AND r.to_slug = :slug) OR (r.to_kind IS NULL AND r.to_name IN (:...idents)))',
            { kind, slug: entry.slug, idents: identifiers },
        )
        .getRawMany()

    const nameCandidates = [...new Set(inverse.filter(r => !r.r_to_kind).map(r => r.r_to_name as string))]
    const resolvedInverse = await resolveNames(db, nameCandidates)

    for (const row of inverse) {
        if (!row.r_to_kind) {
            const target = resolvedInverse.get(row.r_to_name)

            if (!target || target.kind !== kind || target.slug !== entry.slug) continue
        }

        add({ kind: row.s_kind, slug: row.s_slug, name: row.s_name })
    }

    // ── Regroupement par catégorie, dans l'ordre canonique des catégories ─────
    const groups: ICatalogRelatedGroup[] = []

    for (const family of DOC_KINDS as ReadonlyArray<TReferenceKind>) {
        const entries = [...found.values()]
            .filter(t => t.kind === family)
            .map(t => ({ slug: t.slug, name: t.name }))
            .sort((a, b) => a.name.localeCompare(b.name))

        if (entries.length > 0) groups.push({ kind: family, entries })
    }

    return groups
}

/** Catégorie de chaque composant (slug → catégorie), pour dériver celle des composables. */
export async function fetchComponentCategoryMap (db: any): Promise<Map<string, string>> {
    const rows: Array<{ slug: string; category: string }> = await db.query(
        `SELECT slug, category
         FROM public.doc_entry
         WHERE kind = 'component' AND orphaned_at IS NULL AND category IS NOT NULL AND category <> ''`,
    )

    return new Map(rows.map(r => [r.slug, r.category]))
}

/**
 * Le composant unique qui emploie une entrée (id d'entrée → slug du composant), pour les entrées dont `used_by`
 * ne cite qu'UN composant : la famille d'une entrée API est celle du composant qu'elle sert (#1733).
 * Même source que `fetchCatalogMeasures` : les relations `used_by`, doublons de composant écartés.
 */
export async function fetchSoleComponentUsers (db: any): Promise<Map<string, string>> {
    const rels: Array<IUsedByRelation & { entry_id: string }> = await db.query(
        `SELECT r.entry_id, r.to_kind, r.to_slug, r.to_name
         FROM public.doc_relation r JOIN public.doc_entry e ON e.id = r.entry_id
         WHERE r.rel_type = 'used_by' AND r.orphaned_at IS NULL AND e.orphaned_at IS NULL AND e.kind = ANY($1)`,
        [[...CATALOG_MEASURED_KINDS]],
    )
    const byEntry = new Map<string, IUsedByRelation[]>()
    const sole = new Map<string, string>()

    for (const r of rels) byEntry.set(r.entry_id, [...(byEntry.get(r.entry_id) ?? []), r])

    for (const [id, list] of byEntry) {
        const users = distinctComponents(list)

        if (users.length === 1) sole.set(id, users[0]!.slug)
    }

    return sole
}

/**
 * Mesures de la mosaïque pour un lot d'entrées (quatre requêtes au plus, jamais une par entrée) :
 * sous-composants, composants distincts de `used_by`, valeurs documentées, évènements.
 * Les lignes `orphaned_at` ne comptent pas.
 */
export async function fetchCatalogMeasures (
    db: any,
    kind: string,
    entries: ReadonlyArray<{ id: string; slug: string; kind_extra: unknown }>,
): Promise<Map<string, ICatalogMeasures>> {
    const ids = entries.map(e => e.id)
    const out = new Map<string, ICatalogMeasures>(entries.map(e => [e.id, {
        kindExtra: e.kind_extra, hasEmits: false, familyCount: 0, usedByComponentCount: 0, valueCount: 0, values: [], usedBy: [],
    }]))

    if (ids.length === 0) return out

    if (kind === 'component') {
        const slugs = entries.map(e => e.slug)
        const bySlug = new Map(entries.map(e => [e.slug, e.id]))
        const family: Array<{ parent_slug: string; n: number }> = await db.query(
            `SELECT parent_slug, count(*)::int AS n FROM public.doc_entry
             WHERE kind = 'component' AND orphaned_at IS NULL AND parent_slug = ANY($1) GROUP BY parent_slug`,
            [slugs],
        )

        for (const r of family) {
            const m = out.get(bySlug.get(r.parent_slug) ?? '')

            if (m) m.familyCount = r.n
        }

        const emits: Array<{ entry_id: string }> = await db.query(
            `SELECT DISTINCT entry_id FROM public.doc_emit WHERE entry_id = ANY($1) AND orphaned_at IS NULL`,
            [ids],
        )

        for (const r of emits) {
            const m = out.get(r.entry_id)

            if (m) m.hasEmits = true
        }
    }

    if (CATALOG_MEASURED_KINDS.has(kind)) {
        const rels: Array<IUsedByRelation & { entry_id: string }> = await db.query(
            `SELECT entry_id, to_kind, to_slug, to_name FROM public.doc_relation
             WHERE rel_type = 'used_by' AND orphaned_at IS NULL AND entry_id = ANY($1)`,
            [ids],
        )
        const byEntry = new Map<string, IUsedByRelation[]>()

        for (const r of rels) byEntry.set(r.entry_id, [...(byEntry.get(r.entry_id) ?? []), r])

        for (const [id, list] of byEntry) {
            const m = out.get(id)

            if (m) {
                m.usedBy = distinctComponents(list)
                m.usedByComponentCount = m.usedBy.length
            }
        }

        const values: Array<{ entry_id: string; value: string }> = await db.query(
            `SELECT entry_id, value FROM public.doc_value
             WHERE entry_id = ANY($1) AND orphaned_at IS NULL ORDER BY entry_id, position`,
            [ids],
        )
        const counts = new Map<string, number>()

        for (const r of values) {
            const m = out.get(r.entry_id)

            if (!m) continue
            counts.set(r.entry_id, (counts.get(r.entry_id) ?? 0) + 1)
            if (m.values.length < CATALOG_VALUES_LIMIT) m.values.push(r.value)
        }

        for (const [id, n] of counts) out.get(id)!.valueCount = n
    }

    return out
}

/**
 * Catégorie effective de chaque entrée non orpheline, groupée par famille (une valeur PAR entrée,
 * doublons conservés : leur nombre est l'effectif de la catégorie). `kind` restreint à une famille ;
 * `rootsOnly` écarte les sous-composants (`parent_slug`), absents de la mosaïque.
 */
export async function fetchEffectiveCategories (db: any, kind?: string, rootsOnly = false): Promise<Map<string, string[]>> {
    const rows: Array<{ id: string; kind: string; name: string; category: string | null; domain: string | null }> = await db.query(
        `SELECT id, kind, name, category, domain FROM public.doc_entry
         WHERE orphaned_at IS NULL AND ($1::text IS NULL OR kind = $1) AND (NOT $2::boolean OR parent_slug IS NULL)`,
        [kind ?? null, rootsOnly],
    )
    const componentCategories = await fetchComponentCategoryMap(db)
    const soleUsers = await fetchSoleComponentUsers(db)
    const out = new Map<string, string[]>()

    for (const r of rows) {
        const category = resolveEntryCategory(r.kind, { ...r, soleUser: soleUsers.get(r.id) }, componentCategories)

        if (category) out.set(r.kind, [...(out.get(r.kind) ?? []), category])
    }

    return out
}
