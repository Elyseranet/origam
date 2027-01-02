import { FONT_FAMILY } from '../../enums/Commons/font-family.enum'
import type { TAnyString } from './commons.type'

/*********************************************************
 * TFontFamily
 *
 * @description
 * Font-family token key: sans, mono, serif or display.
 *
 * @remarks
 * Maps to `--origam-font__family---{key}`: sans (Inter, Helvetica
 * Neue, Arial), mono (JetBrains Mono, Fira Code), serif (Georgia,
 * Times New Roman), display (same as sans unless themed).
 ********************************************************/
export type TFontFamily = `${FONT_FAMILY}`

/*********************************************************
 * TFontFamilyValue
 *
 * @description
 * A font-family token key or any CSS value such as `var(--x)`.
 *
 * @remarks
 * `TAnyString` keeps key autocompletion (Sonar S4335).
 ********************************************************/
export type TFontFamilyValue = TFontFamily |
    /*********************************************************
     * TAnyString
     *
     * @description
     * Any other CSS font family value.
     ********************************************************/
    TAnyString
