/**
 * catalog-entry-extras.util.ts — champs « mosaïque » d'une entrée de liste (#1680). Pur :
 * il assemble des mesures déjà lues en base (cf. `fetchCatalogMeasures`), il ne lit rien.
 */

import { CATALOG_CAPABILITIES, CATALOG_PREVIEW_LIMIT, PREVIEW_MEDIA_PROPS, PREVIEW_UNRENDERABLE_COMPONENTS } from '../consts/catalog-tile.const'
import type { ICatalogEntryExtras, ICatalogMeasures, ICatalogTag } from '../interfaces/catalog-tile.interface'
import type { TCatalogCapability } from '../types/catalog-tile.type'
import { categoryLabelKey } from './catalog-category.util'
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
 * Aperçus de variantes d'un composant (`kind_extra.previewVariants`) qui SE RENDENT : une tuile n'est haute que
 * si au moins un aperçu s'affiche vraiment. Sont écartés les composants dont les variantes exigent des
 * données que la base ne porte pas (Bracket) et les variantes qui chargent un média (`src` : Audio, Video).
 */
export function renderablePreviews (slug: string, kindExtra: unknown): unknown[] {
    const list = (kindExtra as { previewVariants?: unknown } | null)?.previewVariants

    if (!Array.isArray(list) || PREVIEW_UNRENDERABLE_COMPONENTS.has(slug)) return []

    return list.filter(variant => {
        const props = (variant as { props?: Record<string, unknown> } | null)?.props ?? {}

        return !PREVIEW_MEDIA_PROPS.some(prop => prop in props)
    })
}

/** Nombre d'aperçus qui se rendent : c'est lui, et non le nombre brut, qui décide de la hauteur de la tuile. */
export function previewVariantCount (slug: string, kindExtra: unknown): number {
    return renderablePreviews(slug, kindExtra).length
}

/** Les premiers aperçus qui se rendent, tels que `kind_extra` les porte. */
export function previewVariants (slug: string, kindExtra: unknown): unknown[] {
    return renderablePreviews(slug, kindExtra).slice(0, CATALOG_PREVIEW_LIMIT)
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
    const previews = kind === 'component' ? previewVariantCount(slug, m.kindExtra) : 0
    const size = kind === 'component'
        ? componentTileSize({ familyCount: m.familyCount, previewVariantCount: previews })
        : apiTileSize({ usedByComponentCount: m.usedByComponentCount, valueCount: m.valueCount })

    return {
        ...size,
        category,
        usedByComponentCount: m.usedByComponentCount,
        valueCount: m.valueCount,
        familyCount: m.familyCount,
        previewVariantCount: previews,
        capabilities,
        tags: buildTags(kind, category, capabilities),
        previewVariants: kind === 'component' ? previewVariants(slug, m.kindExtra) : [],
        values: m.values,
        usedBy: m.usedBy
    }
}
