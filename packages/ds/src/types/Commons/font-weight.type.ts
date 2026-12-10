import { FONT_WEIGHT } from '../../enums/Commons/font-weight.enum'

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
 * emitted verbatim (#1018). `& {}` keeps the rung autocompletion.
 ********************************************************/
export type TFontWeightValue = TFontWeight | (string & {})
