import { LINE_HEIGHT } from '../../enums/Commons/line-height.enum'
import type { TAnyString } from './commons.type'

/**
 * Line-height token keys (map to `--origam-font__lineHeight---{key}`):
 *   none 1 · tight 1.25 · snug 1.375 · normal 1.5 · relaxed 1.625 · loose 2
 */
export type TLineHeight = `${LINE_HEIGHT}`

/*********************************************************
 * TLineHeightValue
 *
 * @description
 * A token rung (`TLineHeight`) OR a free CSS value (`var(--x)`, `calc()`...)
 * emitted verbatim (#1018). `TAnyString` keeps the rung autocompletion (Sonar S4335).
 ********************************************************/
export type TLineHeightValue = TLineHeight | TAnyString
