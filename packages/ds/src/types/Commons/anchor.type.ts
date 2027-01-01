import { BORDER_LOGICAL_AXIS } from '../../enums/Commons/border.enum'
import { BLOCK, INLINE, START_END } from '../../enums/Commons/anchor.enum'

/*********************************************************
 * TStartEnd
 *
 * @description
 * Logical side: start or end.
 ********************************************************/
export type TStartEnd = `${START_END}`

export type TBlock = `${BLOCK}`
/*********************************************************
 * TBlockStartEnd
 *
 * @description
 * Top, bottom, start or end.
 ********************************************************/
export type TBlockStartEnd = TBlock | TStartEnd

/*********************************************************
 * TInline
 *
 * @description
 * Horizontal physical side: left or right.
 ********************************************************/
export type TInline = `${INLINE}`
/*********************************************************
 * TInlineStartEnd
 *
 * @description
 * Left, right, start or end.
 ********************************************************/
export type TInlineStartEnd = TInline | TStartEnd

/*********************************************************
 * TDirectionBoth
 *
 * @description
 * Physical side: top, bottom, left or right.
 ********************************************************/
export type TDirectionBoth = TBlock | TInline

/*********************************************************
 * TLogicalSide
 *
 * @description
 * Logical box side: `block-start`, `block-end`, `inline-start` or
 * `inline-end`. It follows the writing direction.
 *
 * @remarks
 * Built from `BORDER_LOGICAL_AXIS` and `START_END` so logical sides
 * cannot drift from the axis props reading the same members. The
 * axis enum is border-named but not border-scoped: padding and
 * margin maps use it too.
 ********************************************************/
export type TLogicalSide = `${BORDER_LOGICAL_AXIS}-${START_END}`

/*********************************************************
 * TLogicalCorner
 *
 * @description
 * Logical box corner: `start-start`, `start-end`, `end-start` or `end-end`,
 * block side first, as in CSS `border-start-start-radius`.
 *
 * @remarks
 * Order of the native `border-{block}-{inline}-radius` names: block
 * end first, then inline end.
 ********************************************************/
export type TLogicalCorner = `${START_END}-${START_END}`

/*********************************************************
 * TAnchor
 *
 * @description
 * Position of the `location` prop: a side, `center`, or a side followed by an
 * alignment such as `'top left'`.
 ********************************************************/
export type TAnchor =
    | TBlock
    | TInline
    | 'center'
    | 'center center'
    | `${TBlock} ${TInline | 'center'}`
    | `${TInline} ${TBlock | 'center'}`

/*********************************************************
 * TParsedAnchor
 *
 * @description
 * An anchor split into its side and its alignment.
 ********************************************************/
export type TParsedAnchor =
    | { side: 'center', align: 'center' }
    | { side: TBlock, align: TInline | 'center' }
    | { side: TInline, align: TBlock | 'center' }


