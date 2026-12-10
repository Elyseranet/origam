import { FONT_SIZE } from '../../enums/Commons/font-size.enum'
import type { TAnyString } from './commons.type'

/**
 * Font-size token keys (map to `--origam-font__size---{key}`):
 *   xs 0.625rem · sm 0.75rem · md 0.875rem · lg 1rem · xl 1.125rem
 *   2xl 1.25rem · 3xl 1.5rem · 4xl 1.875rem · 5xl 2.25rem
 */
export type TFontSize = `${FONT_SIZE}`

/*********************************************************
 * TFontSizeValue
 *
 * @description
 * A scale rung (`TFontSize`) OR a free CSS length (`0.9375rem`, `15px`,
 * `var(--x)`) for a size off the scale (#1104). A rung resolves through
 * `var(--origam-font__size---{rung})`; anything else is emitted verbatim.
 * `TAnyString` keeps the rung autocompletion without the empty-type
 * intersection SonarQube flags as BUG/CRITICAL (#771).
 ********************************************************/
export type TFontSizeValue = TFontSize | TAnyString
