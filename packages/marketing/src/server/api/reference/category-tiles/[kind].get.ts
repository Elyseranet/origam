/**
 * GET /api/reference/category-tiles/:kind
 *
 * Les tuiles de catégorie de la mosaïque (#1680) : libellé i18n, icône aquarelle, ordre et effectif,
 * lus dans `doc_category` (remplie par `syncDocCategories`). Seules les catégories qu'au moins
 * une entrée non orpheline utilise sont renvoyées. Si `doc_category` est vide (base pas encore
 * synchronisée), les mêmes lignes sont calculées à la volée : la réponse n'est jamais vide à tort.
 *
 * `count` compte les entrées de la catégorie EFFECTIVE (celle des composables est dérivée), sous-composants
 * exclus (la mosaïque ne montre que les composants racines) —
 * la valeur à comparer à `entry.category` dans `GET /api/reference/:kind` est `key`.
 *
 * Validation : :kind ∈ 8 DOC_KINDS (400 sinon). Réponse : ICatalogCategoryTile[], triée par `position`.
 * Cache : 5 min par famille.
 */

import { DocCategory } from '../../../db/entities'
import { REFERENCE_CACHE_NAMES, REFERENCE_CACHE_TTL_SECONDS } from '../../../../consts/cache.const'
import type { ICatalogCategoryTile } from '../../../../interfaces/catalog-tile.interface'
import type { TReferenceKind } from '../../../../types/api-reference.type'
import { buildCategoryRows } from '../../../../utils/catalog-category.util'
import { fetchEffectiveCategories } from '../../../../utils/catalog-queries.util'
import { referenceCategoryTilesCacheKey } from '../../../../utils/reference-cache.util'

import { useDb } from '../../../../utils/db.util'
import { assertKind } from '../../../../utils/reference-validation.util'

export default defineCachedEventHandler(
    async (event): Promise<ICatalogCategoryTile[]> => {
        const kind = getRouterParam(event, 'kind') ?? ''
        assertKind(kind)

        const db = await useDb()
        const used = (await fetchEffectiveCategories(db, kind, true)).get(kind) ?? []
        const counts = new Map<string, number>()

        for (const category of used) counts.set(category, (counts.get(category) ?? 0) + 1)

        const stored = await db.getRepository(DocCategory).find({ where: { kind }, order: { position: 'ASC' } })
        const rows = stored.length > 0 ? stored : buildCategoryRows(kind as TReferenceKind, counts.keys())

        return rows
            .filter(r => counts.has(r.key))
            .map(r => ({
                key: r.key,
                labelKey: r.label_key ?? '',
                labelFallback: r.label_fallback ?? r.key,
                icon: r.icon ?? '',
                position: r.position,
                count: counts.get(r.key) ?? 0,
            }))
    },
    {
        maxAge: REFERENCE_CACHE_TTL_SECONDS,
        name: REFERENCE_CACHE_NAMES.categoryTiles,
        getKey: event => referenceCategoryTilesCacheKey(getRouterParam(event, 'kind') ?? ''),
    },
)
