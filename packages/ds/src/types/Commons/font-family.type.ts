import { FONT_FAMILY } from '../../enums/Commons/font-family.enum'
import type { TAnyString } from './commons.type'

/*********************************************************
 * TFontFamily
 *
 * @description
 * Font-family token key: sans, mono, serif or display.
 ********************************************************/
export type TFontFamily = `${FONT_FAMILY}`

/*********************************************************
 * TFontFamilyValue
 *
 * @description
 * A font-family token key or any CSS value such as `var(--x)`.
 ********************************************************/
export type TFontFamilyValue = TFontFamily | TAnyString
