/** Named values interpolated into a translation: figures computed at build, never typed in a locale. */
export type TWhyParams = Record<string, number>

/** Format d'une carte de la mosaïque : un carré, deux colonnes de large, ou deux rangées de haut. */
export type TWhyTileShape = 'small' | 'wide' | 'tall'

/** Pastels du kit (point et fond de mise en avant). */
export type TWhyPastel = 'sakura' | 'lavande' | 'ciel' | 'abricot' | 'matcha'
