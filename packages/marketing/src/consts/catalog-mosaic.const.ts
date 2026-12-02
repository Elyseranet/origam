import type { TReferenceKind } from '~/types/api-reference.type'
import { ENSO_BRUSH_IVORY, ENSO_BRUSH_VIOLET } from '~/consts/enso.const'
import type { IEnsoArt } from '~/interfaces/enso.interface'
import type { TCatalogMosaicColumns } from '~/types/catalog-mosaic.type'
import type { TCatalogCardShape } from '~/types/catalog-tile.type'

/** Colonnes de la mosaïque : bureau, tablette (601 à 1000 px) et mobile (600 px et moins). */
export const CATALOG_MOSAIC_COLUMNS: Readonly<Record<'DESKTOP' | 'TABLET' | 'MOBILE', TCatalogMosaicColumns>> = {
    DESKTOP: 4,
    TABLET: 2,
    MOBILE: 1
}

/** Largeur d'écran (px) à partir de laquelle la mosaïque passe à 2 puis à 4 colonnes. */
export const CATALOG_MOSAIC_BREAKPOINTS = {
    TABLET_MIN: 601,
    DESKTOP_MIN: 1001
} as const

/** Hauteur d'une rangée de la mosaïque (px) : fixe, pour que les tuiles doubles restent alignées. */
export const CATALOG_MOSAIC_ROW_HEIGHT = 212

/** Rangée plus basse des listes API, dont les tuiles n'ont pas d'aperçu. */
export const CATALOG_MOSAIC_ROW_HEIGHT_API = 176

/** Espace entre les tuiles (px). */
export const CATALOG_MOSAIC_GAP = 16

/** Au-delà de ce nombre de catégories, la bande n'affiche que les plus fournies et un menu donne le reste. */
export const CATALOG_BAND_MAX_TILES = 12

/** Nombre de catégories mises en avant quand la bande est repliée. */
export const CATALOG_BAND_FEATURED = 6

/** Tags affichés au plus sur une tuile. */
export const CATALOG_TILE_MAX_TAGS = 2

/** Composants listés au plus sur une tuile (valeurs : le double). */
export const CATALOG_TILE_MAX_LISTED = 6

/** Aquarelles de composants montrées au plus sur la planche d'une carte horizontale d'une liste API. */
export const CATALOG_TILE_MAX_USER_ICONS = 4

/** Route de l'index de chaque catégorie du catalogue, sans préfixe de locale. */
export const CATALOG_INDEX_ROUTES: Readonly<Record<TReferenceKind, string>> = {
    component: '/components',
    directive: '/directives',
    composable: '/composables',
    type: '/types',
    enum: '/enums',
    interface: '/interfaces',
    util: '/utils',
    const: '/consts'
}

/** Les listes dont les tuiles n'ont ni famille ni variantes : leur rangée est plus basse. */
export const CATALOG_API_KINDS: readonly TReferenceKind[] = ['type', 'enum', 'interface', 'util', 'const', 'composable']

/** Le pinceau sous la phrase de recherche : violet en clair, ivoire en sombre. */
export const CATALOG_PHRASE_BRUSH: IEnsoArt = {
    width: ENSO_BRUSH_VIOLET.width,
    height: ENSO_BRUSH_VIOLET.height,
    light: { src: ENSO_BRUSH_VIOLET.src, srcset: ENSO_BRUSH_VIOLET.srcset },
    dark: { src: ENSO_BRUSH_IVORY.src, srcset: ENSO_BRUSH_IVORY.srcset }
}

/** Largeur d'affichage (px) du pinceau de la phrase : choisit le fichier 1x / 2x. */
export const CATALOG_PHRASE_BRUSH_WIDTH = 420

/** Clé `useState` de la graine du tirage des formats : tirée une fois par requête côté serveur, relue telle quelle à l'hydratation. */
export const CATALOG_CARD_SEED_KEY = 'catalog-card-seed'

/** Poids du tirage du format, parmi les formats qu'une carte peut porter. Composants avec aquarelle : de tout, le carré un peu devant. */
export const CATALOG_SHAPE_WEIGHTS: Readonly<Record<'component' | 'api', Readonly<Record<TCatalogCardShape, number>>>> = {
    component: { square: 4, horizontal: 3, vertical: 3 },
    api: { square: 1, horizontal: 1, vertical: 0 }
}

/** Cartes mises en avant au plus par liste, parmi les horizontales éligibles (≈ 1 sur 10 de /components). */
export const CATALOG_HIGHLIGHT_MAX = 9
