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

/**
 * Au-delà de ce nombre de cartes la mosaïque n'en nomme plus aucune : le navigateur photographie chaque élément nommé et
 * le filtre de /interfaces (1 010 cartes) mettait 3,4 s à répondre, contre 0,2 s pour /components (95) et 0,3 s pour /utils (410).
 * Sans nom, le filtrage garde le fondu de la page et perd le déplacement carte par carte.
 */
export const VIEW_TRANSITION_MAX_NAMED_TILES = 500

/**
 * Au-delà de ce nombre d'entrées dans la liste (total, pas affichées) le filtrage n'appelle plus `startViewTransition` :
 * le navigateur capture la page entière avant et après, et le retour à la liste complète (1 010 cartes sur /interfaces)
 * est l'état le plus lourd, quel que soit le nombre de cartes affichées au départ.
 */
export const VIEW_TRANSITION_MAX_ANIMATED_TILES = 500

/** Marque posée sur les éléments d'une carte qui portent un nom partagé, pour les retrouver et les retirer. */
export const VIEW_TRANSITION_HERO_ATTR = 'data-vt-hero'

/** Les éléments d'une carte qui deviennent l'en-tête de la fiche : la planche et le nom. */
export const VIEW_TRANSITION_HERO_PARTS = [
    { selector: '.catalog-tile__plate', name: VIEW_TRANSITION_NAME.HERO_PLATE },
    { selector: '.catalog-tile__name', name: VIEW_TRANSITION_NAME.HERO_TITLE }
] as const
