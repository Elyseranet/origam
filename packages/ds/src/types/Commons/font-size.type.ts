import { FONT_SIZE } from '../../enums/Commons/font-size.enum'
import type { TAnyString } from './commons.type'

/*********************************************************
 * TFontSize
 *
 * @description
 * Font-size token key, from `xs` to `5xl`.
 *
 * @remarks
 * Maps to `--origam-font__size---{key}`: xs 0.625rem, sm 0.75rem, md
 * 0.875rem, lg 1rem, xl 1.125rem, 2xl 1.25rem, 3xl 1.5rem, 4xl
 * 1.875rem, 5xl 2.25rem.
 ********************************************************/
export type TFontSize = `${FONT_SIZE}`

/*********************************************************
 * TFontSizeValue
 *
 * @description
 * A font-size token key or any CSS length such as `15px`.
 *
 * @remarks
 * A key resolves through `var(--origam-font__size---{key})`,
 * anything else is emitted verbatim. `TAnyString` keeps key
 * autocompletion without the empty-type intersection SonarQube
 * reports as a bug.
 ********************************************************/
export type TFontSizeValue = TFontSize |
    /*********************************************************
     * TAnyString
     *
     * @description
     * Any other CSS font size value.
     ********************************************************/
    TAnyString
