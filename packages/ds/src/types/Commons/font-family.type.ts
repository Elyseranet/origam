import { FONT_FAMILY } from '../../enums/Commons/font-family.enum'

/**
 * Font-family token keys (map to `--origam-font__family---{key}`):
 *   sans (Inter / Helvetica Neue / Arial) · mono (JetBrains Mono / Fira Code) · serif (Georgia / Times New Roman) · display (= sans unless themed)
 */
export type TFontFamily = `${FONT_FAMILY}`

/*********************************************************
 * TFontFamilyValue
 *
 * @description
 * A token rung (`TFontFamily`) OR a free CSS value (`var(--x)`, `calc()`...)
 * emitted verbatim (#1018). `& {}` keeps the rung autocompletion.
 ********************************************************/
export type TFontFamilyValue = TFontFamily | (string & {})
