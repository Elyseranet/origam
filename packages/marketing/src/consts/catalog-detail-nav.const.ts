/**
 * Constantes de la navigation des fiches de détail du catalogue (#1032).
 */

/**
 * Nom du slot indexé d'`OrigamBreadcrumb` qui remplace le maillon 2 (la
 * catégorie, après Accueil et Fonctionnalités). Contient un point : il ne peut
 * s'écrire qu'en slot dynamique.
 */
export const CATALOG_BREADCRUMB_CATEGORY_SLOT = 'item.2'

/**
 * Encart « Same subject in the other categories » (#1172) : au-delà de ce nombre
 * d'entrées, une catégorie se replie et propose « Show all N ». 12 = trois lignes
 * de quatre colonnes sur bureau. Les entrées repliées restent dans le DOM.
 */
export const CATALOG_RELATED_LIMIT = 12

/** Props de chaque entrée de l'encart « même sujet » (lien compact, coins `sm`, corps `sm`). */
export const CATALOG_RELATED_ITEM_PROPS = {
    rounded: 'sm',
    fontSize: 'sm'
} as const

/** Pistes de la grille des entrées : autant de colonnes de 12rem que la ligne en contient. */
export const CATALOG_RELATED_COLUMNS = 'repeat(auto-fill, minmax(12rem, 1fr))'

/** Icône du bouton de repli de l'encart « même sujet » : ligne repliée, puis dépliée. */
export const CATALOG_RELATED_ICON_COLLAPSED = 'mdi-chevron-down'
export const CATALOG_RELATED_ICON_EXPANDED = 'mdi-chevron-up'

/**
 * Couleur du filet entre les lignes de l'encart « même sujet » : le jeton
 * sémantique de bordure par défaut, celui du cadre de la liste des props
 * (`RowList`). `border-block-start` seul peindrait en `currentColor`, c'est-à-dire
 * en couleur de texte. Le jeton `subtle` a été mesuré trop pâle sous le thème
 * origam du site quand il valait `rgba(0, 0, 0, 0.04)`, avant #793.
 */
export const CATALOG_RELATED_RULE_COLOR = 'var(--origam-color__border---default)'
