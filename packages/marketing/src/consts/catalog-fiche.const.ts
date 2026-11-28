import type { InjectionKey } from 'vue'
import type { ICatalogFicheContext } from '~/interfaces/catalog-fiche.interface'

/** Sous ce nombre de bandes, une fiche n'a pas de sommaire. */
export const CATALOG_FICHE_MIN_SECTIONS = 3

/** Bandes posées sur `sunken` (le terrain d'essai) ; les autres alternent `default` / `overlay`. */
export const CATALOG_FICHE_SUNKEN_IDS: readonly string[] = ['section-playground']

/** La bande « lue » est celle qui traverse cette ligne : 35 % du haut de l'écran. */
export const CATALOG_TOC_READ_LINE_MARGIN = '-35% 0px -65% 0px'

export const CATALOG_FICHE_KEY: InjectionKey<ICatalogFicheContext> = Symbol('catalog-fiche')
