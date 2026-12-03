import type { ICatalogAirLayer } from '~/interfaces/catalog-air.interface'
import type { TCatalogAirPastel } from '~/types/catalog-air.type'

/** Une tuile d'air toutes les 6 rangées des composants, toutes les 8 des listes API ; la première à la 3e rangée (1-indexée). */
export const CATALOG_AIR_EVERY_ROWS = { COMPONENT: 6, API: 8 } as const
export const CATALOG_AIR_FIRST_ROW = 3

/** Sous ce nombre de rangées, la liste filtrée n'a aucune tuile d'air. */
export const CATALOG_AIR_MIN_ROWS = 6

/** Largeur d'une tuile d'air, en colonnes. */
export const CATALOG_AIR_SPAN = 2

/** Hauteur du bandeau à une colonne (px). */
export const CATALOG_AIR_COMPACT_HEIGHT = 96

/** Alternance des pastels : `rang % 2`. */
export const CATALOG_AIR_PASTELS: readonly TCatalogAirPastel[] = ['sakura', 'lavande']

const ENSO = '/brand/enso'
const both = (file: string, width: number): ICatalogAirLayer => ({ light: `${ ENSO }/light/${ file }`, dark: `${ ENSO }/dark/${ file }`, width })
const shared = (file: string, width: number): ICatalogAirLayer => ({ light: `${ ENSO }/shared/${ file }`, dark: `${ ENSO }/shared/${ file }`, width })
const brush: ICatalogAirLayer = { light: `${ ENSO }/shared/brush-violet-480.avif`, dark: `${ ENSO }/shared/brush-ivory-480.avif`, width: 240 }

/**
 * Les 6 textures (T1 à T6) : couches d'assets enso EXISTANTS, dans l'ordre de dessin. Texture = `rang % 6`.
 * Le placement, la taille et l'opacité de chaque couche vivent dans `CatalogAirTile.vue` (classe `--t{n}` + `__layer--{i}`).
 */
export const CATALOG_AIR_TEXTURES: readonly (readonly ICatalogAirLayer[])[] = [
    // T1 branche : la branche de cerisier, deux pétales, un trait de pinceau très pâle
    [shared('sakura-corner-440.avif', 220), both('petal-07-96.avif', 22), both('petal-12-96.avif', 16), brush],
    // T2 pétales : une dérive en diagonale, sans branche
    [both('petal-01-96.avif', 22), both('petal-07-96.avif', 16), both('petal-12-96.avif', 18), both('petal-01-96.avif', 26), both('petal-07-96.avif', 14), both('petal-12-96.avif', 20), brush],
    // T3 cercle : l'enso ouvert, coupé par le bord
    [both('enso-open-400.avif', 200)],
    // T4 crête : le paysage du pied de page et un disque de soleil
    [both('page-foreground-800.avif', 400), shared('sun-disc-270.avif', 46)],
    // T5 pinceau : un trait violet (ivoire en sombre) en travers, et la marque dorée
    [brush, shared('gold-tick-120.avif', 60)],
    // T6 washi : le grain du papier, sous le lavis CSS
    [both('paper-washi-1024.avif', 1024)]
]
