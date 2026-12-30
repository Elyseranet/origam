/**
 * GET /api/reference/neighbours/:kind/:slug
 *
 * Navigation d'une fiche de détail (#1032) : ses voisins dans l'ordre de
 * l'INDEX de la catégorie, et les entrées des autres catégories qui lui sont
 * reliées.
 *
 * ⛔ Une seule route, un seul endroit où l'ordre est décidé
 * (`orderCatalogSequence`) : un prev / next calculé côté page, avec un autre
 * tri, divergerait de l'index dès que la collation Postgres et `.sort()` JS
 * ne s'accordent plus.
 *
 * `related` ne lit QUE des relations stockées (`doc_relation`), dans les deux
 * sens — jamais de rapprochement par ressemblance de nom.
 *
 * `?locale=` : la description des voisins prev / next est traduite côté
 * serveur (#325), la locale entre donc dans la clé de cache.
 *
 * Cache : 5 min par kind:slug:locale, comme les autres routes /api/reference/**.
 */

import { DocEntry } from '../../../../db/entities'
import { REFERENCE_CACHE_NAMES, REFERENCE_CACHE_TTL_SECONDS } from '../../../../../consts/cache.const'
import { referenceNeighboursCacheKey } from '../../../../../utils/reference-cache.util'
import {
    groupOf,
    neighboursIn,
    orderCatalogSequence,
    orderSiblings,
} from '../../../../../utils/catalog-neighbours.util'
import {
    fetchCatalogRows,
    fetchCategoryOrder,
    fetchFamilyOrder,
    fetchRelatedGroups,
} from '../../../../../utils/catalog-queries.util'
import type { ICatalogNeighbours } from '../../../../../interfaces/catalog-neighbours.interface'
import type { TReferenceKind } from '../../../../../types/api-reference.type'

import { localizeReference } from '../../../../../utils/doc-translation.util'
import { resolveLocale } from '../../../../../utils/reference-locale.util'
import { useDb } from '../../../../../utils/db.util'
import { assertKind, assertSlug } from '../../../../../utils/reference-validation.util'
export default defineCachedEventHandler(
    async (event): Promise<ICatalogNeighbours> => {
        const kind = getRouterParam(event, 'kind') ?? ''
        const slug = getRouterParam(event, 'slug') ?? ''
        assertKind(kind)
        assertSlug(slug)

        const db = await useDb()

        const entry: any = await db
            .getRepository(DocEntry)
            .createQueryBuilder('e')
            .where('e.kind = :kind AND e.slug = :slug', { kind, slug })
            .andWhere('e.orphaned_at IS NULL')
            .getOne()

        if (!entry) {
            throw createError({ statusCode: 404, statusMessage: `${kind} '${slug}' not found` })
        }

        const categoryKind = kind as TReferenceKind
        const rows = await fetchCatalogRows(db, kind)

        const sequence = entry.parent_slug
            ? orderSiblings(rows, entry.parent_slug, await fetchFamilyOrder(db, entry.parent_slug))
            : orderCatalogSequence(categoryKind, rows, await fetchCategoryOrder(db, kind))

        const { prev, next } = neighboursIn(categoryKind, sequence, slug)
        const related = await fetchRelatedGroups(db, categoryKind, entry)

        // La catégorie effective de la fiche (celle de l'index), pas la catégorie source.
        const category = groupOf(categoryKind, rows.find(r => r.slug === slug) ?? entry)

        await localizeReference(db, kind, [prev, next].filter(card => card !== null), resolveLocale(getQuery(event).locale))

        return { category, prev, next, related }
    },
    {
        maxAge: REFERENCE_CACHE_TTL_SECONDS,
        name: REFERENCE_CACHE_NAMES.neighbours,
        getKey: (event) =>
            referenceNeighboursCacheKey(getRouterParam(event, 'kind') ?? '', getRouterParam(event, 'slug') ?? '', resolveLocale(getQuery(event).locale)),
    },
)
