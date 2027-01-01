import { FONT_SIZE } from '../../enums/Commons/font-size.enum'
import type { TAnyString } from './commons.type'

/*********************************************************
 * TFontSize
 *
 * @description
 * Font-size token key, from `xs` to `5xl`.
 ********************************************************/
export type TFontSize = `${FONT_SIZE}`

/*********************************************************
 * TFontSizeValue
 *
 * @description
 * A font-size token key or any CSS length such as `15px`.
 ********************************************************/
export type TFontSizeValue = TFontSize | TAnyString
