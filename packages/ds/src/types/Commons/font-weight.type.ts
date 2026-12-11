import { FONT_WEIGHT } from '../../enums/Commons/font-weight.enum'
import type { TAnyString } from './commons.type'

/**
 * Font-weight token keys (map to `--origam-font__weight---{key}`):
 *   regular 400 · medium 500 · semibold 600 · bold 700 · extrabold 800 · black 900
 */
export type TFontWeight = `${FONT_WEIGHT}`

/*********************************************************
 * TFontWeightValue
 *
 * @description
 * A token rung (`TFontWeight`) OR a free CSS value (`var(--x)`, `calc()`...)
 * emitted verbatim (#1018). `TAnyString` keeps the rung autocompletion (Sonar S4335).
 ********************************************************/
export type TFontWeightValue = TFontWeight | TAnyString
