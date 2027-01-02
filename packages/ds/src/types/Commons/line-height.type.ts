import { LINE_HEIGHT } from '../../enums/Commons/line-height.enum'
import type { TAnyString } from './commons.type'

/*********************************************************
 * TLineHeight
 *
 * @description
 * Line-height token key, from `none` to `loose`.
 *
 * @remarks
 * Keys map to `--origam-font__lineHeight---{key}`: none 1, tight 1.25, snug
 * 1.375, normal 1.5, relaxed 1.625, loose 2.
 ********************************************************/
export type TLineHeight = `${LINE_HEIGHT}`

/*********************************************************
 * TLineHeightValue
 *
 * @description
 * A line-height token key or any CSS value such as `var(--x)`.
 *
 * @remarks
 * Free values are emitted verbatim; `TAnyString` keeps the key
 * autocompletion.
 ********************************************************/
export type TLineHeightValue = TLineHeight |
    /*********************************************************
     * TAnyString
     *
     * @description
     * Any other CSS line height value.
     ********************************************************/
    TAnyString
