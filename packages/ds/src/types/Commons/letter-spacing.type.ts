import { LETTER_SPACING } from '../../enums/Commons/letter-spacing.enum'
import type { TAnyString } from './commons.type'

/*********************************************************
 * TLetterSpacing
 *
 * @description
 * Letter-spacing token key, from `tight` to `widest`.
 *
 * @remarks
 * Keys map to `--origam-font__letterSpacing---{key}`: tight -0.025em, normal
 * 0em, wide 0.0094em, wider 0.0125em, widest 0.0893em.
 ********************************************************/
export type TLetterSpacing = `${LETTER_SPACING}`

/*********************************************************
 * TLetterSpacingValue
 *
 * @description
 * A letter-spacing token key or any CSS value such as `var(--x)`.
 *
 * @remarks
 * Free values are emitted verbatim; `TAnyString` keeps the key
 * autocompletion.
 ********************************************************/
export type TLetterSpacingValue = TLetterSpacing |
    /*********************************************************
     * TAnyString
     *
     * @description
     * Any other CSS letter spacing value.
     ********************************************************/
    TAnyString
