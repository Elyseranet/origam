import type { TCatalogPastel } from '~/types/catalog-tile.type'

export interface IRoadmapPhaseItem {
    titleKey: string
    descriptionKey: string
    /** The one item of the page the owner wants to stand out (3.0.0, #1648): lavender pastel. */
    highlight?: boolean
}

export interface IRoadmapPhase {
    id: string
    eyebrowKey: string
    titleKey: string
    items: IRoadmapPhaseItem[]
}

/**
 * One category pavé of the catalogue index.
 *
 * `count` and `dataCy` are resolved in the page's `computed`: the template
 * must stay free of expressions.
 */
export interface IRoadmapCatalogueGroup {
    key: string
    label: string
    count: number
    dataCy: string
    pastel: TCatalogPastel
}

export interface IRoadmapStat {
    value: string
    labelKey: string
}
