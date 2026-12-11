import { LETTER_SPACING } from '../../enums/Commons/letter-spacing.enum'
import type { TAnyString } from './commons.type'

/**
 * Letter-spacing token keys (map to `--origam-font__letterSpacing---{key}`):
 *   tight -0.025em · normal 0em · wide 0.0094em · wider 0.0125em · widest 0.0893em
 */
export type TLetterSpacing = `${LETTER_SPACING}`

/*********************************************************
 * TLetterSpacingValue
 *
 * @description
 * A token rung (`TLetterSpacing`) OR a free CSS value (`var(--x)`, `calc()`...)
 * emitted verbatim (#1018). `TAnyString` keeps the rung autocompletion (Sonar S4335).
 ********************************************************/
export type TLetterSpacingValue = TLetterSpacing | TAnyString
