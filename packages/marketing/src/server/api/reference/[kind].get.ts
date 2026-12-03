/**
 * GET /api/reference/:kind
 *
 * Returns the lightweight catalog for one entity family. Replaces the static
 * *_CATALOG constants and the import.meta.glob index patterns used by the
 * pages index.vue files.
 *
 * Validation: :kind must be one of the 8 DOC_KINDS (400 otherwise).
 *
 * Query params:
 *   ?category=<string>        filter by category/domain (all if omitted)
 *   ?limit=<number>           cap the number of entries returned (all if omitted)
 *   ?orphaned=1               include orphaned entries (excluded by default)
 *   ?includePropSurface=1     (component only) include props[] + playground in each entry.
 *                             Each prop's `type.values` is populated with the REAL
 *                             literal values of the referenced `type`/`enum` doc entry
 *                             (e.g. `TVariant` → `['text','flat',…]`) whenever the type
 *                             is a bare reference rather than an inlined union — lets the
 *                             theme builder derive a closed-enum control without relying
 *                             on a hand-curated `playground` entry (never fabricated).
 *   ?locale=<string>          locale for descriptionFallback resolution (ADR #325).
 *                             Validated against I18N_LOCALE_CODES; missing/unknown
 *                             values silently fall back to DEFAULT_LOCALE — never a 4xx.
 *                             Reaches reference-mappers.ts (signature only for now —
 *                             resolving the translated value is ticket 4, not this one).
 *
 * Every entry (all kinds) also carries ICatalogEntryExtras (#1680, mosaic lists): effective
 * `category` (derived for composables), `tileCols` / `tileRows`, distinct `usedByComponentCount`,
 * `valueCount`, `familyCount`, `previewVariantCount`, `capabilities` and filterable `tags`.
 * `?category=` on composable filters on the DERIVED category.
 *
 * Response shape per kind:
 *   component  - IComponentEntry[]   (includes family members via batch relation query)
 *                with ?includePropSurface=1: IComponentThemeSurface[] (props + playground)
 *   composable - IComposableEntry[]  (includes related slugs)
 *   const      - IConstEntry[]
 *   directive  - catalog entry (slug, name, icon, category, descriptionKey, descriptionFallback)
 *   enum       - IEnumEntry[]
 *   interface  - IInterfaceEntry[]
 *   type       - ITypeEntry[]        (includes kind: type or enum from kind_extra)
 *   util       - IUtilEntry[]        (includes related slugs)
 *
 * Cache: 5 min per kind + filter + LOCALE combination — the locale is part of the
 * cache key precisely because it changes the response content (descriptionFallback),
 * so caching without it would serve one locale's text to every other locale (ADR #325).
 * Invalidate on re-sync / backoffice edit (ticket E clears the storage keys).
 */

import { DocEntry, DocProp, DocRelation, DocValue } from '../../db/entities'
import { REFERENCE_CACHE_NAMES, REFERENCE_CACHE_TTL_SECONDS } from '../../../consts/cache.const'
import { referenceCatalogCacheKey } from '../../../utils/reference-cache.util'
import { fetchCatalogMeasures, fetchComponentCategoryMap, fetchSoleComponentUsers } from '../../../utils/catalog-queries.util'
import { CATALOG_DERIVED_CATEGORY_KINDS } from '../../../consts/catalog-api-category.const'
import { resolveEntryCategory } from '../../../utils/catalog-category.util'
import { buildEntryExtras } from '../../../utils/catalog-entry-extras.util'
import { resolveLocale } from '../../../utils/reference-locale.util'
import { mapComponentEntry, mapComposableEntry, mapConstEntry, mapDirectiveCatalogEntry, mapEnumEntry, mapInterfaceEntry, mapTypeEntry, mapUtilEntry } from '../../../utils/reference-mappers.util'
import type { TDescriptionsBySlug } from '../../../types/api-reference.type'
import type { TLocaleCode } from '../../../types/i18n.type'

import { useDb } from '../../../utils/db.util'
import { assertKind } from '../../../utils/reference-validation.util'
/** Inline type to avoid cross-directory import type issues with Nitro esbuild. */

export default defineCachedEventHandler(
    async (event) => {
        const kind = getRouterParam(event, 'kind') ?? ''
        assertKind(kind)

        const query = getQuery(event)
        const locale = resolveLocale(query.locale)
        const categoryFilter = typeof query.category === 'string' && query.category
            ? query.category
            : undefined
        const limitRaw = typeof query.limit === 'string' ? parseInt(query.limit, 10) : undefined
        const limit = limitRaw && Number.isFinite(limitRaw) && limitRaw > 0 ? limitRaw : undefined
        const includeOrphaned = query.orphaned === '1'
        const includePropSurface = query.includePropSurface === '1' && kind === 'component'

        const db = await useDb()
        const entryRepo = db.getRepository(DocEntry)

        let qb = entryRepo
            .createQueryBuilder('e')
            .where('e.kind = :kind', { kind })
            .orderBy('e.name', 'ASC')

        if (!includeOrphaned) {
            qb = qb.andWhere('e.orphaned_at IS NULL')
        }
        // La catégorie des composables et des listes API est dérivée (`resolveEntryCategory`) : on la filtre après coup.
        if (categoryFilter && !CATALOG_DERIVED_CATEGORY_KINDS.includes(kind)) {
            qb = qb.andWhere('e.category = :cat', { cat: categoryFilter })
        }
        if (limit) {
            qb = qb.limit(limit)
        }

        const entries: any[] = await qb.getMany()

        if (entries.length === 0) return []

        // ─── Kinds with relation data in the catalog ───────────────────────

        if (kind === 'component' && includePropSurface) {
            return buildComponentThemeCatalog(db, entries)
        }

        const mapped = await buildCatalog(db, kind, entries, locale)
        const measures = await fetchCatalogMeasures(db, kind, entries)
        const componentCategories = CATALOG_DERIVED_CATEGORY_KINDS.includes(kind) ? await fetchComponentCategoryMap(db) : new Map<string, string>()

        const soleUsers = CATALOG_DERIVED_CATEGORY_KINDS.includes(kind) ? await fetchSoleComponentUsers(db) : new Map<string, string>()

        // Champs de la mosaïque (#1680) : catégorie effective, taille de tuile, capacités, tags.
        const enriched = mapped.map((entry: any, i: number) => {
            const row = entries[i]

            return {
                ...entry,
                ...buildEntryExtras(kind, resolveEntryCategory(kind, { ...row, soleUser: soleUsers.get(row.id) }, componentCategories), measures.get(row.id)!, row.slug),
            }
        })

        return categoryFilter && CATALOG_DERIVED_CATEGORY_KINDS.includes(kind) ? enriched.filter(e => e.category === categoryFilter) : enriched
    },
    {
        maxAge: REFERENCE_CACHE_TTL_SECONDS,
        name: REFERENCE_CACHE_NAMES.catalog,
        getKey: (event) => {
            const q = getQuery(event)
            return referenceCatalogCacheKey({
                kind: getRouterParam(event, 'kind') ?? '',
                includePropSurface: q.includePropSurface === '1',
                category: q.category,
                limit: q.limit,
                orphaned: q.orphaned,
                locale: resolveLocale(q.locale),
            })
        },
    },
)

/** Entrées mappées, dans l'ordre de `entries` — l'index sert à rapprocher chaque ligne de ses mesures. */
async function buildCatalog (db: any, kind: string, entries: any[], locale: TLocaleCode): Promise<any[]> {
    if (kind === 'component') return buildComponentCatalog(db, entries, locale)
    if (kind === 'composable') return buildRelatedCatalog(db, entries, mapComposableEntry, locale) as Promise<any[]>
    if (kind === 'util') return buildRelatedCatalog(db, entries, mapUtilEntry, locale) as Promise<any[]>

    return entries.map((e: any) => {
        switch (kind) {
            case 'const': return mapConstEntry(e, locale)
            case 'directive': return mapDirectiveCatalogEntry(e, locale)
            case 'enum': return mapEnumEntry(e, locale)
            case 'interface': return mapInterfaceEntry(e, locale)
            case 'type': return mapTypeEntry(e, locale)
            default: return { slug: e.slug, name: e.name }
        }
    })
}

// ─── Catalog builders with batch relation queries ──────────────────────────

/**
 * Component catalog: includes IComponentFamilyMember[] for each entry.
 * Two extra queries: family relations + family member descriptions.
 */
async function buildComponentCatalog (db: any, entries: any[], locale: TLocaleCode) {
    const ids = entries.map((e: any) => e.id as string)

    const familyRels: any[] = ids.length > 0
        ? await db
            .getRepository(DocRelation)
            .createQueryBuilder('r')
            .where('r.entry_id IN (:...ids)', { ids })
            .andWhere('r.rel_type = :rt', { rt: 'family' })
            .orderBy('r.position', 'ASC')
            .getMany()
        : []

    // Batch-fetch descriptions for family member entries.
    const descMap: TDescriptionsBySlug = new Map()
    const familySlugs = [...new Set(familyRels.map((r: any) => r.to_slug).filter(Boolean))]
    if (familySlugs.length > 0) {
        const descRows: any[] = await db
            .getRepository(DocEntry)
            .createQueryBuilder('fe')
            .where('fe.kind = :k AND fe.slug IN (:...slugs)', { k: 'component', slugs: familySlugs })
            .getMany()
        for (const row of descRows) {
            descMap.set(row.slug, {
                description_key: row.description_key,
                description_fallback: row.description_fallback,
            })
        }
    }

    // Group family members by parent entry_id.
    const familyByEntryId = new Map<string, ReturnType<typeof mapComponentEntry>['family']>()
    for (const rel of familyRels) {
        const list = familyByEntryId.get(rel.entry_id) ?? []
        const desc = descMap.get(rel.to_slug) ?? { description_key: null, description_fallback: null }
        list.push({
            slug: rel.to_slug ?? '',
            name: rel.to_name ?? '',
            descriptionKey: rel.description_key || desc.description_key || '',
            descriptionFallback: rel.description_fallback || desc.description_fallback || '',
        })
        familyByEntryId.set(rel.entry_id, list)
    }

    return entries.map((e: any) =>
        mapComponentEntry(e, familyByEntryId.get(e.id) ?? [], locale),
    )
}

/**
 * Component catalog with full prop surface — used by the /theming builder.
 *
 * Returns a flat array of IComponentThemeSurface objects (no family relation
 * data, but includes `props[]` and `playground` for every component).
 * Consumed by useThemeBuilderCatalog via ?includePropSurface=1.
 */
async function buildComponentThemeCatalog (db: any, entries: any[]) {
    const ids = entries.map((e: any) => e.id as string)

    const propRows: any[] = ids.length > 0
        ? await db
            .getRepository(DocProp)
            .createQueryBuilder('p')
            .where('p.entry_id IN (:...ids)', { ids })
            .andWhere('p.orphaned_at IS NULL')
            .orderBy('p.entry_id', 'ASC')
            .addOrderBy('p.position', 'ASC')
            .getMany()
        : []

    const propsByEntryId = new Map<string, any[]>()
    for (const p of propRows) {
        const bucket = propsByEntryId.get(p.entry_id) ?? []
        bucket.push(p)
        propsByEntryId.set(p.entry_id, bucket)
    }

    const valuesByTypeRef = await resolvePropTypeValues(db, propRows)

    return entries.map((e: any) => ({
        slug: e.slug,
        name: e.name,
        icon: e.icon ?? '',
        category: e.category ?? '',
        parentSlug: e.parent_slug ?? null,
        descriptionFallback: e.description_fallback ?? '',
        descriptionKey: e.description_key ?? '',
        playground: (e.kind_extra as any)?.playground ?? null,
        props: (propsByEntryId.get(e.id) ?? []).map((p: any) => ({
            name: p.name,
            type: {
                label: p.type_label ?? '',
                slug: p.type_slug ?? null,
                kind: p.type_kind ?? null,
                values: valuesByTypeRef.get(typeRefKey(p.type_kind, p.type_slug)),
            },
            required: p.required ?? false,
            defaultValue: p.default_value ?? '',
        })),
    }))
}

/** Composite key for the `(type_kind, type_slug)` → values[] lookup map. */
function typeRefKey (typeKind: unknown, typeSlug: unknown): string {
    return `${typeKind ?? ''}:${typeSlug ?? ''}`
}

/**
 * Resolve the REAL literal values behind every closed-enum prop whose type is
 * a bare reference (`type_kind` = `'type'`/`'enum'`, e.g. `variant: TVariant`)
 * rather than an inlined string-literal union. Without this, the theme
 * builder can only offer a proper `<select>` when a prop's type happens to be
 * written as `'a' | 'b' | 'c'` verbatim in the source, or when a control was
 * hand-curated in `playground` — every other closed enum (the majority: any
 * prop typed via a named `T*` alias backed by an enum) degrades to a free-text
 * input. Batches ONE query for the referenced `type`/`enum` doc entries and
 * ONE for their `doc_value` rows — same tables `/api/reference/type/:slug`
 * and `/api/reference/enum/:slug` already expose, so nothing is invented.
 */
async function resolvePropTypeValues (db: any, propRows: any[]): Promise<Map<string, string[]>> {
    const refs = new Set<string>()
    for (const p of propRows) {
        const kind = p.type_kind
        const slug = p.type_slug
        if ((kind === 'type' || kind === 'enum') && slug) refs.add(`${kind}:${slug}`)
    }
    if (refs.size === 0) return new Map()

    const typeSlugs = [...refs].filter(r => r.startsWith('type:')).map(r => r.slice('type:'.length))
    const enumSlugs = [...refs].filter(r => r.startsWith('enum:')).map(r => r.slice('enum:'.length))

    const qb = db
        .getRepository(DocEntry)
        .createQueryBuilder('e')
        .select(['e.id', 'e.kind', 'e.slug'])
        .where('e.orphaned_at IS NULL')
        .andWhere(
            '((e.kind = :typeKind AND e.slug IN (:...typeSlugs)) OR (e.kind = :enumKind AND e.slug IN (:...enumSlugs)))',
            {
                typeKind: 'type',
                typeSlugs: typeSlugs.length > 0 ? typeSlugs : [''],
                enumKind: 'enum',
                enumSlugs: enumSlugs.length > 0 ? enumSlugs : [''],
            },
        )
    const typeOrEnumEntries: any[] = await qb.getMany()
    if (typeOrEnumEntries.length === 0) return new Map()

    const entryIdToRefKey = new Map<string, string>()
    for (const row of typeOrEnumEntries) entryIdToRefKey.set(row.id, `${row.kind}:${row.slug}`)

    const entryIds = typeOrEnumEntries.map((row: any) => row.id)
    const valueRows: any[] = await db
        .getRepository(DocValue)
        .createQueryBuilder('v')
        .where('v.entry_id IN (:...entryIds)', { entryIds })
        .andWhere('v.orphaned_at IS NULL')
        .orderBy('v.entry_id', 'ASC')
        .addOrderBy('v.position', 'ASC')
        .getMany()

    const valuesByTypeRef = new Map<string, string[]>()
    for (const v of valueRows) {
        const refKey = entryIdToRefKey.get(v.entry_id)
        if (!refKey) continue
        const bucket = valuesByTypeRef.get(refKey) ?? []
        bucket.push(v.value)
        valuesByTypeRef.set(refKey, bucket)
    }
    return valuesByTypeRef
}

/**
 * Generic "related slugs" catalog builder — used for composable and util.
 * Accepts the entry-level mapper so the shape stays kind-specific.
 */
async function buildRelatedCatalog (
    db: any,
    entries: any[],
    mapper: (row: any, related: string[], locale: TLocaleCode) => unknown,
    locale: TLocaleCode,
) {
    const ids = entries.map((e: any) => e.id as string)

    const relRels: any[] = ids.length > 0
        ? await db
            .getRepository(DocRelation)
            .createQueryBuilder('r')
            .where('r.entry_id IN (:...ids)', { ids })
            .andWhere('r.rel_type = :rt', { rt: 'related' })
            .getMany()
        : []

    const relatedByEntryId = new Map<string, string[]>()
    for (const rel of relRels) {
        const list = relatedByEntryId.get(rel.entry_id) ?? []
        if (rel.to_slug) list.push(rel.to_slug)
        relatedByEntryId.set(rel.entry_id, list)
    }

    return entries.map((e: any) => mapper(e, relatedByEntryId.get(e.id) ?? [], locale))
}
