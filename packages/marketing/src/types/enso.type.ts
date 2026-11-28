import type { COLOR_MODE } from 'origam/enums'
import type { ENSO_SECTION_SURFACE } from '~/enums/enso-section.enum'

/** Ce qui précède une `EnsoSection` : la surface de la bande d'avant, ou l'en-tête de page (`header`). */
export type TEnsoSectionAfter = `${ENSO_SECTION_SURFACE}` | 'header'

/** Variables CSS posées en `style` sur un décor enso (`--enso-art-light`, `--enso-art-dark`, `--petal-*`). */
export type TEnsoArtVars = Record<`--${string}`, string | number>

/** Variante d'une illustration enso : le mode concret de la page, jamais `auto`. */
export type TEnsoMode = Exclude<`${COLOR_MODE}`, `${COLOR_MODE.AUTO}`>
