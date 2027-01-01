import { LETTER_SPACING } from '../../enums/Commons/letter-spacing.enum'
import type { TAnyString } from './commons.type'

/*********************************************************
 * TLetterSpacing
 *
 * @description
 * Letter-spacing token key, from `tight` to `widest`.
 ********************************************************/
export type TLetterSpacing = `${LETTER_SPACING}`

/*********************************************************
 * TLetterSpacingValue
 *
 * @description
 * A letter-spacing token key or any CSS value such as `var(--x)`.
 ********************************************************/
export type TLetterSpacingValue = TLetterSpacing | TAnyString
