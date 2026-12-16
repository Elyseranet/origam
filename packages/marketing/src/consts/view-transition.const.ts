/** Noms de View Transition partagés entre une carte du catalogue et l'en-tête de la fiche qu'elle ouvre. */
export const VIEW_TRANSITION_NAME = {
    HERO_TITLE: 'hero-title'
} as const

/** Types posés sur la transition d'une fiche à sa voisine : le CSS y accroche le sens du glissement. */
export const VIEW_TRANSITION_TYPE = {
    NEXT: 'next',
    PREV: 'prev'
} as const

/** Marque posée sur les éléments d'une carte qui portent un nom partagé, pour les retrouver et les retirer. */
export const VIEW_TRANSITION_HERO_ATTR = 'data-vt-hero'

/** L'élément d'une carte qui devient le titre de la fiche : le nom seul, la planche ne se transforme pas. */
export const VIEW_TRANSITION_HERO_PARTS = [
    { selector: '.catalog-tile__name', name: VIEW_TRANSITION_NAME.HERO_TITLE }
] as const
