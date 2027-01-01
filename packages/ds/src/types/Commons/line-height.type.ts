import { LINE_HEIGHT } from '../../enums/Commons/line-height.enum'
import type { TAnyString } from './commons.type'

/*********************************************************
 * TLineHeight
 *
 * @description
 * Line-height token key, from `none` to `loose`.
 ********************************************************/
export type TLineHeight = `${LINE_HEIGHT}`

/*********************************************************
 * TLineHeightValue
 *
 * @description
 * A line-height token key or any CSS value such as `var(--x)`.
 ********************************************************/
export type TLineHeightValue = TLineHeight | TAnyString
