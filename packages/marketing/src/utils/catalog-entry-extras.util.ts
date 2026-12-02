/**
 * catalog-entry-extras.util.ts — champs « mosaïque » d'une entrée de liste (#1680). Pur :
 * il assemble des mesures déjà lues en base (cf. `fetchCatalogMeasures`), il ne lit rien.
 */

import { CATALOG_CAPABILITIES, CATALOG_PREVIEW_LIMIT } from '../consts/catalog-tile.const'
import type { ICatalogEntryExtras, ICatalogMeasures, ICatalogTag } from '../interfaces/catalog-tile.interface'
import type { TCatalogCapability } from '../types/catalog-tile.type'
import { categoryLabelKey } from './catalog-category.util'
import { catalogComponentIcon } from './catalog-icon.util'
import { apiTileSize, componentTileSize } from './catalog-tile.util'

const arrayLength = (v: unknown): number => (Array.isArray(v) ? v.length : 0)

/** Ce qu'une fiche de composant documente, lu dans `kind_extra` + ses évènements. */
export function componentCapabilities (kindExtra: unknown, hasEmits: boolean): TCatalogCapability[] {
    const extra = (kindExtra ?? {}) as { a11y?: { keyboard?: unknown }; tokens?: { excerpt?: unknown } }
    const found: Record<TCatalogCapability, boolean> = {
        events: hasEmits,
        keyboard: arrayLength(extra.a11y?.keyboard) > 0,
        tokens: arrayLength(extra.tokens?.excerpt) > 0
    }

    return CATALOG_CAPABILITIES.map(c => c.key).filter(k => found[k])
}

/**
 * Variantes documentées d'un composant (`kind_extra.previewVariants`). Les cartes ne rendent plus d'aperçu : seul
 * compte qu'il y ait des variantes à nommer, pas qu'elles se rendent dans une carte.
 */
function documentedVariants (kindExtra: unknown): unknown[] {
    const list = (kindExtra as { previewVariants?: unknown } | null)?.previewVariants

    return Array.isArray(list) ? list : []
}

/** Nombre de variantes documentées : il décide du vertical et de la mise en avant. */
export function previewVariantCount (kindExtra: unknown): number {
    return documentedVariants(kindExtra).length
}

/** Les premières variantes documentées, telles que `kind_extra` les porte (leur `label` nomme la ligne de la carte). */
export function previewVariants (kindExtra: unknown): unknown[] {
    return documentedVariants(kindExtra).slice(0, CATALOG_PREVIEW_LIMIT)
}

/** Tags filtrables : la catégorie, puis les capacités. */
export function buildTags (kind: string, category: string, capabilities: ReadonlyArray<TCatalogCapability>): ICatalogTag[] {
    const tags: ICatalogTag[] = []

    if (category) {
        tags.push({ type: 'category', key: category, labelKey: categoryLabelKey(kind, category), labelFallback: category })
    }

    for (const c of CATALOG_CAPABILITIES) {
        if (capabilities.includes(c.key)) {
            tags.push({ type: 'capability', key: c.key, labelKey: c.labelKey, labelFallback: c.labelFallback })
        }
    }

    return tags
}

/** Champs ajoutés à une entrée de `GET /api/reference/:kind`. */
export function buildEntryExtras (kind: string, category: string, m: ICatalogMeasures, slug: string): ICatalogEntryExtras {
    const capabilities = kind === 'component' ? componentCapabilities(m.kindExtra, m.hasEmits) : []
    const previews = kind === 'component' ? previewVariantCount(m.kindExtra) : 0
    const size = kind === 'component'
        ? componentTileSize({ familyCount: m.familyCount, previewVariantCount: previews, hasWatercolor: catalogComponentIcon(slug) !== null })
        : apiTileSize({ usedByComponentCount: m.usedByComponentCount })

    return {
        ...size,
        category,
        usedByComponentCount: m.usedByComponentCount,
        valueCount: m.valueCount,
        familyCount: m.familyCount,
        previewVariantCount: previews,
        capabilities,
        tags: buildTags(kind, category, capabilities),
        previewVariants: kind === 'component' ? previewVariants(m.kindExtra) : [],
        values: m.values,
        usedBy: m.usedBy
    }
}
