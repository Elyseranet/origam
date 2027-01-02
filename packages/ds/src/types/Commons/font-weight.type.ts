import { FONT_WEIGHT } from '../../enums/Commons/font-weight.enum'
import type { TAnyString } from './commons.type'

/*********************************************************
 * TFontWeight
 *
 * @description
 * Font-weight token key: regular, medium, semibold, bold, extrabold or black.
 *
 * @remarks
 * Maps to `--origam-font__weight---{key}`: regular 400, medium 500,
 * semibold 600, bold 700, extrabold 800, black 900.
 ********************************************************/
export type TFontWeight = `${FONT_WEIGHT}`

/*********************************************************
 * TFontWeightValue
 *
 * @description
 * A font-weight token key or any CSS value such as `var(--x)`.
 *
 * @remarks
 * `TAnyString` keeps key autocompletion (Sonar S4335).
 ********************************************************/
export type TFontWeightValue = TFontWeight |
    /*********************************************************
     * TAnyString
     *
     * @description
     * Any other CSS font weight value.
     ********************************************************/
    TAnyString
