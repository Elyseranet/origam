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
 * @value block-start :: Start side on the block axis.
 * @value block-end :: End side on the block axis.
 * @value inline-start :: Start side on the inline axis.
 * @value inline-end :: End side on the inline axis.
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
 * @value start-start :: Corner at block start and inline start.
 * @value start-end :: Corner at block start and inline end.
 * @value end-start :: Corner at block end and inline start.
 * @value end-end :: Corner at block end and inline end.
 ********************************************************/
export type TLogicalCorner = `${START_END}-${START_END}`

/*********************************************************
 * TAnchor
 *
 * @description
 * Position of the `location` prop: a side, `center`, or a side followed by an
 * alignment such as `'top left'`.
 * @value top left :: Top side, aligned on the left.
 * @value top right :: Top side, aligned on the right.
 * @value top center :: Top side, centred.
 * @value bottom left :: Bottom side, aligned on the left.
 * @value bottom right :: Bottom side, aligned on the right.
 * @value bottom center :: Bottom side, centred.
 * @value left center :: Left side, centred.
 * @value left top :: Left side, aligned on the top.
 * @value left bottom :: Left side, aligned on the bottom.
 * @value right center :: Right side, centred.
 * @value right top :: Right side, aligned on the top.
 * @value right bottom :: Right side, aligned on the bottom.
 ********************************************************/
export type TAnchor =
    | TBlock
    | TInline
    /*********************************************************
     * 'center'
     *
     * @description
     * Anchored at the center.
     ********************************************************/
    | 'center'
    /*********************************************************
     * 'center center'
     *
     * @description
     * Centered on both axes.
     ********************************************************/
    | 'center center'
    | `${TBlock} ${TInline | 'center'}`
    | `${TInline} ${TBlock | 'center'}`

/*********************************************************
 * TParsedAnchor
 *
 * @description
 * An anchor split into its side and its alignment.
 * @value { side: "left" | "right"; align: "center" | "top" | "bottom"; } :: Anchor on the left or right side, with its vertical alignment.
 * @value { side: "top" | "bottom"; align: "center" | "left" | "right"; } :: Anchor on the top or bottom side, with its horizontal alignment.
 ********************************************************/
export type TParsedAnchor =
    /*********************************************************
     * { side: 'center', align: 'center' }
     *
     * @description
     * Centered on both axes.
     ********************************************************/
    | { side: 'center', align: 'center' }
    | { side: TBlock, align: TInline | 'center' }
    | { side: TInline, align: TBlock | 'center' }


