/** Noms de View Transition partagés entre une carte du catalogue et l'en-tête de la fiche qu'elle ouvre. */
export const VIEW_TRANSITION_NAME = {
    HERO_PLATE: 'hero-plate',
    HERO_TITLE: 'hero-title',
    TILE_PREFIX: 'tile-'
} as const

/** Types posés sur la transition d'une fiche à sa voisine : le CSS y accroche le sens du glissement. */
export const VIEW_TRANSITION_TYPE = {
    NEXT: 'next',
    PREV: 'prev'
} as const

/** Marque posée sur les éléments d'une carte qui portent un nom partagé, pour les retrouver et les retirer. */
export const VIEW_TRANSITION_HERO_ATTR = 'data-vt-hero'

/** Les éléments d'une carte qui deviennent l'en-tête de la fiche : la planche et le nom. */
export const VIEW_TRANSITION_HERO_PARTS = [
    { selector: '.catalog-tile__plate', name: VIEW_TRANSITION_NAME.HERO_PLATE },
    { selector: '.catalog-tile__name', name: VIEW_TRANSITION_NAME.HERO_TITLE }
] as const
