import { FONT_WEIGHT } from '../../enums/Commons/font-weight.enum'
import type { TAnyString } from './commons.type'

/*********************************************************
 * TFontWeight
 *
 * @description
 * Font-weight token key: regular, medium, semibold, bold, extrabold or black.
 ********************************************************/
export type TFontWeight = `${FONT_WEIGHT}`

/*********************************************************
 * TFontWeightValue
 *
 * @description
 * A font-weight token key or any CSS value such as `var(--x)`.
 ********************************************************/
export type TFontWeightValue = TFontWeight | TAnyString
