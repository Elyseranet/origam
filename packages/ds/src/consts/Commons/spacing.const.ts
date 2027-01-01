import { BLOCK, INLINE, START_END } from '../../enums/Commons/anchor.enum'
import { BORDER_LOGICAL_AXIS } from '../../enums/Commons/border.enum'

import type { TDirectionBoth, TLogicalCorner, TLogicalSide } from '../../types/Commons/anchor.type'
import type { TBorderLogicalAxis } from '../../types/Commons/border.type'

/*********************************************************
 * SPACING_SCALE_STEPS
 *
 * @description
 * Spacing scale steps that have utility classes. Pass them as
 * strings (`padding="4"`); a number is read as pixels.
 *
 * @remarks
 * Each step resolves to `var(--origam-space---{step})` (`.origam--p-*` /
 * `.origam--m-*`). Shared by `usePadding` and `useMargin`: the scale belongs
 * to the token set, not to an axis.
 ********************************************************/
export const SPACING_SCALE_STEPS: ReadonlyArray<string> = [
    /*********************************************************
     * '0'
     *
     * @description
     * Spacing scale step 0.
     ********************************************************/
    '0',
        /*********************************************************
         * '1'
         *
         * @description
         * Spacing scale step 1.
         ********************************************************/
        '1',
        /*********************************************************
         * '2'
         *
         * @description
         * Spacing scale step 2.
         ********************************************************/
        '2',
        /*********************************************************
         * '3'
         *
         * @description
         * Spacing scale step 3.
         ********************************************************/
        '3',
        /*********************************************************
         * '4'
         *
         * @description
         * Spacing scale step 4.
         ********************************************************/
        '4',
        /*********************************************************
         * '5'
         *
         * @description
         * Spacing scale step 5.
         ********************************************************/
        '5',
        /*********************************************************
         * '6'
         *
         * @description
         * Spacing scale step 6.
         ********************************************************/
        '6',
        /*********************************************************
         * '8'
         *
         * @description
         * Spacing scale step 8.
         ********************************************************/
        '8',
        /*********************************************************
         * '10'
         *
         * @description
         * Spacing scale step 10.
         ********************************************************/
        '10',
        /*********************************************************
         * '12'
         *
         * @description
         * Spacing scale step 12.
         ********************************************************/
        '12'
]

/*********************************************************
 * PADDING_POSITION_MAP
 *
 * @description
 * Maps each physical side to its `padding` prop.
 *
 * @remarks
 * Physical props emit physical CSS (`padding-top`). The 4-value `padding`
 * shorthand differs: it spreads over LOGICAL axes, in top / left / bottom /
 * right order.
 ********************************************************/
export const PADDING_POSITION_MAP: ReadonlyArray<{ side: TDirectionBoth, prop: 'paddingTop' | 'paddingRight' | 'paddingBottom' | 'paddingLeft' }> = [
    /*********************************************************
     * {side: BLOCK.TOP, prop: 'paddingTop'}
     *
     * @description
     * Top side and its padding prop.
     ********************************************************/
    {side: BLOCK.TOP, prop: 'paddingTop'},
    /*********************************************************
     * {side: INLINE.RIGHT, prop: 'paddingRight'}
     *
     * @description
     * Right side and its padding prop.
     ********************************************************/
    {side: INLINE.RIGHT, prop: 'paddingRight'},
    /*********************************************************
     * {side: BLOCK.BOTTOM, prop: 'paddingBottom'}
     *
     * @description
     * Bottom side and its padding prop.
     ********************************************************/
    {side: BLOCK.BOTTOM, prop: 'paddingBottom'},
    /*********************************************************
     * {side: INLINE.LEFT, prop: 'paddingLeft'}
     *
     * @description
     * Left side and its padding prop.
     ********************************************************/
    {side: INLINE.LEFT, prop: 'paddingLeft'},
] as const

/*********************************************************
 * PADDING_LOGICAL_AXIS_MAP
 *
 * @description
 * Maps the logical axes to the `paddingBlock` and `paddingInline`
 * props.
 *
 * @remarks
 * Native CSS logical shorthands (`padding-block` / `padding-inline`), so RTL
 * works without translation.
 ********************************************************/
export const PADDING_LOGICAL_AXIS_MAP: ReadonlyArray<{ axis: TBorderLogicalAxis, prop: 'paddingBlock' | 'paddingInline' }> = [
    /*********************************************************
     * {axis: BORDER_LOGICAL_AXIS.BLOCK, prop: 'paddingBlock'}
     *
     * @description
     * Block axis and its padding prop.
     ********************************************************/
    {axis: BORDER_LOGICAL_AXIS.BLOCK, prop: 'paddingBlock'},
    /*********************************************************
     * {axis: BORDER_LOGICAL_AXIS.INLINE, prop: 'paddingInline'}
     *
     * @description
     * Inline axis and its padding prop.
     ********************************************************/
    {axis: BORDER_LOGICAL_AXIS.INLINE, prop: 'paddingInline'},
] as const

/*********************************************************
 * PADDING_LOGICAL_SIDE_MAP
 *
 * @description
 * Maps each logical edge to its `padding` prop, such as
 * `paddingInlineStart`.
 *
 * @remarks
 * Precedence: pushed after the logical axis, so `paddingInlineStart` beats
 * `paddingInline`, and before the physical side, so `paddingLeft` still
 * beats it.
 ********************************************************/
export const PADDING_LOGICAL_SIDE_MAP: ReadonlyArray<{ side: TLogicalSide, prop: 'paddingBlockStart' | 'paddingBlockEnd' | 'paddingInlineStart' | 'paddingInlineEnd' }> = [
    /*********************************************************
     * {side: `${BORDER_LOGICAL_AXIS.BLOCK}-${START_END.START}`, prop: 'paddingBlockStart'}
     *
     * @description
     * Block start edge and its padding prop.
     ********************************************************/
    {side: `${BORDER_LOGICAL_AXIS.BLOCK}-${START_END.START}`, prop: 'paddingBlockStart'},
    /*********************************************************
     * {side: `${BORDER_LOGICAL_AXIS.BLOCK}-${START_END.END}`, prop: 'paddingBlockEnd'}
     *
     * @description
     * Block end edge and its padding prop.
     ********************************************************/
    {side: `${BORDER_LOGICAL_AXIS.BLOCK}-${START_END.END}`, prop: 'paddingBlockEnd'},
    /*********************************************************
     * {side: `${BORDER_LOGICAL_AXIS.INLINE}-${START_END.START}`, prop: 'paddingInlineStart'}
     *
     * @description
     * Inline start edge and its padding prop.
     ********************************************************/
    {side: `${BORDER_LOGICAL_AXIS.INLINE}-${START_END.START}`, prop: 'paddingInlineStart'},
    /*********************************************************
     * {side: `${BORDER_LOGICAL_AXIS.INLINE}-${START_END.END}`, prop: 'paddingInlineEnd'}
     *
     * @description
     * Inline end edge and its padding prop.
     ********************************************************/
    {side: `${BORDER_LOGICAL_AXIS.INLINE}-${START_END.END}`, prop: 'paddingInlineEnd'},
] as const

/*********************************************************
 * MARGIN_POSITION_MAP
 *
 * @description
 * Maps each physical side to its `margin` prop.
 ********************************************************/
export const MARGIN_POSITION_MAP: ReadonlyArray<{ side: TDirectionBoth, prop: 'marginTop' | 'marginRight' | 'marginBottom' | 'marginLeft' }> = [
    /*********************************************************
     * {side: BLOCK.TOP, prop: 'marginTop'}
     *
     * @description
     * Top side and its margin prop.
     ********************************************************/
    {side: BLOCK.TOP, prop: 'marginTop'},
    /*********************************************************
     * {side: INLINE.RIGHT, prop: 'marginRight'}
     *
     * @description
     * Right side and its margin prop.
     ********************************************************/
    {side: INLINE.RIGHT, prop: 'marginRight'},
    /*********************************************************
     * {side: BLOCK.BOTTOM, prop: 'marginBottom'}
     *
     * @description
     * Bottom side and its margin prop.
     ********************************************************/
    {side: BLOCK.BOTTOM, prop: 'marginBottom'},
    /*********************************************************
     * {side: INLINE.LEFT, prop: 'marginLeft'}
     *
     * @description
     * Left side and its margin prop.
     ********************************************************/
    {side: INLINE.LEFT, prop: 'marginLeft'},
] as const

/*********************************************************
 * MARGIN_LOGICAL_AXIS_MAP
 *
 * @description
 * Maps the logical axes to the `marginBlock` and `marginInline`
 * props.
 ********************************************************/
export const MARGIN_LOGICAL_AXIS_MAP: ReadonlyArray<{ axis: TBorderLogicalAxis, prop: 'marginBlock' | 'marginInline' }> = [
    /*********************************************************
     * {axis: BORDER_LOGICAL_AXIS.BLOCK, prop: 'marginBlock'}
     *
     * @description
     * Block axis and its margin prop.
     ********************************************************/
    {axis: BORDER_LOGICAL_AXIS.BLOCK, prop: 'marginBlock'},
    /*********************************************************
     * {axis: BORDER_LOGICAL_AXIS.INLINE, prop: 'marginInline'}
     *
     * @description
     * Inline axis and its margin prop.
     ********************************************************/
    {axis: BORDER_LOGICAL_AXIS.INLINE, prop: 'marginInline'},
] as const

/*********************************************************
 * MARGIN_LOGICAL_SIDE_MAP
 *
 * @description
 * Maps each logical edge to its `margin` prop, such as
 * `marginInlineStart`.
 *
 * @remarks
 * Same precedence as `PADDING_LOGICAL_SIDE_MAP`. Accepts `auto`:
 * `marginInlineStart="auto"` pushes a flex child to the far end correctly
 * under RTL, unlike `marginLeft`.
 ********************************************************/
export const MARGIN_LOGICAL_SIDE_MAP: ReadonlyArray<{ side: TLogicalSide, prop: 'marginBlockStart' | 'marginBlockEnd' | 'marginInlineStart' | 'marginInlineEnd' }> = [
    /*********************************************************
     * {side: `${BORDER_LOGICAL_AXIS.BLOCK}-${START_END.START}`, prop: 'marginBlockStart'}
     *
     * @description
     * Block start edge and its margin prop.
     ********************************************************/
    {side: `${BORDER_LOGICAL_AXIS.BLOCK}-${START_END.START}`, prop: 'marginBlockStart'},
    /*********************************************************
     * {side: `${BORDER_LOGICAL_AXIS.BLOCK}-${START_END.END}`, prop: 'marginBlockEnd'}
     *
     * @description
     * Block end edge and its margin prop.
     ********************************************************/
    {side: `${BORDER_LOGICAL_AXIS.BLOCK}-${START_END.END}`, prop: 'marginBlockEnd'},
    /*********************************************************
     * {side: `${BORDER_LOGICAL_AXIS.INLINE}-${START_END.START}`, prop: 'marginInlineStart'}
     *
     * @description
     * Inline start edge and its margin prop.
     ********************************************************/
    {side: `${BORDER_LOGICAL_AXIS.INLINE}-${START_END.START}`, prop: 'marginInlineStart'},
    /*********************************************************
     * {side: `${BORDER_LOGICAL_AXIS.INLINE}-${START_END.END}`, prop: 'marginInlineEnd'}
     *
     * @description
     * Inline end edge and its margin prop.
     ********************************************************/
    {side: `${BORDER_LOGICAL_AXIS.INLINE}-${START_END.END}`, prop: 'marginInlineEnd'},
] as const

/*********************************************************
 * ROUNDED_CORNER_MAP
 *
 * @description
 * Maps each physical corner to its `rounded` prop.
 *
 * @remarks
 * The 4-value `rounded` shorthand emits logical corners; these physical
 * declarations are pushed last so they win by declaration order.
 ********************************************************/
export const ROUNDED_CORNER_MAP: ReadonlyArray<{ corner: string, prop: 'roundedTopLeft' | 'roundedTopRight' | 'roundedBottomLeft' | 'roundedBottomRight' }> = [
    /*********************************************************
     * {corner: 'top-left', prop: 'roundedTopLeft'}
     *
     * @description
     * Top left corner and its rounded prop.
     ********************************************************/
    {corner: 'top-left', prop: 'roundedTopLeft'},
    /*********************************************************
     * {corner: 'top-right', prop: 'roundedTopRight'}
     *
     * @description
     * Top right corner and its rounded prop.
     ********************************************************/
    {corner: 'top-right', prop: 'roundedTopRight'},
    /*********************************************************
     * {corner: 'bottom-left', prop: 'roundedBottomLeft'}
     *
     * @description
     * Bottom left corner and its rounded prop.
     ********************************************************/
    {corner: 'bottom-left', prop: 'roundedBottomLeft'},
    /*********************************************************
     * {corner: 'bottom-right', prop: 'roundedBottomRight'}
     *
     * @description
     * Bottom right corner and its rounded prop.
     ********************************************************/
    {corner: 'bottom-right', prop: 'roundedBottomRight'},
] as const

/*********************************************************
 * ROUNDED_LOGICAL_CORNER_MAP
 *
 * @description
 * Maps each logical corner to its `rounded` prop, such as
 * `roundedStartStart`.
 *
 * @remarks
 * Corner names are `{block}-{inline}` as in CSS (`start-start` is top-left
 * in LTR), not a clockwise order: swapping the halves addresses the opposite
 * corner. Precedence: after the `rounded` shorthand, before the physical
 * corners.
 ********************************************************/
export const ROUNDED_LOGICAL_CORNER_MAP: ReadonlyArray<{ corner: TLogicalCorner, prop: 'roundedStartStart' | 'roundedStartEnd' | 'roundedEndStart' | 'roundedEndEnd' }> = [
    /*********************************************************
     * {corner: `${START_END.START}-${START_END.START}`, prop: 'roundedStartStart'}
     *
     * @description
     * Logical start-start corner (block-inline) and its rounded prop.
     ********************************************************/
    {corner: `${START_END.START}-${START_END.START}`, prop: 'roundedStartStart'},
    /*********************************************************
     * {corner: `${START_END.START}-${START_END.END}`, prop: 'roundedStartEnd'}
     *
     * @description
     * Logical start-end corner (block-inline) and its rounded prop.
     ********************************************************/
    {corner: `${START_END.START}-${START_END.END}`, prop: 'roundedStartEnd'},
    /*********************************************************
     * {corner: `${START_END.END}-${START_END.START}`, prop: 'roundedEndStart'}
     *
     * @description
     * Logical end-start corner (block-inline) and its rounded prop.
     ********************************************************/
    {corner: `${START_END.END}-${START_END.START}`, prop: 'roundedEndStart'},
    /*********************************************************
     * {corner: `${START_END.END}-${START_END.END}`, prop: 'roundedEndEnd'}
     *
     * @description
     * Logical end-end corner (block-inline) and its rounded prop.
     ********************************************************/
    {corner: `${START_END.END}-${START_END.END}`, prop: 'roundedEndEnd'},
] as const

/*********************************************************
 * NAMED_RADIUS_TOKEN
 *
 * @description
 * Radius token of each named size, from `x-small` to `x-large`,
 * shared by `rounded` and the per-corner props.
 *
 * @remarks
 * One table so `roundedTopLeft="large"` and `rounded="large"` cannot drift.
 * `shaped` / `shaped-invert` are absent: corner-asymmetric, owned by
 * component SCSS.
 ********************************************************/
export const NAMED_RADIUS_TOKEN: Readonly<Record<string, string>> = {
    /*********************************************************
     * 'x-small'
     *
     * @description
     * Radius of the x-small size: the xs radius token.
     ********************************************************/
    'x-small': 'var(--origam-radius---xs, 2px)',
    /*********************************************************
     * 'small'
     *
     * @description
     * Radius of the small size: the sm radius token.
     ********************************************************/
    'small':   'var(--origam-radius---sm, 4px)',
    /*********************************************************
     * 'default'
     *
     * @description
     * Radius of the default size: the md radius token.
     ********************************************************/
    'default': 'var(--origam-radius---md, 8px)',
    /*********************************************************
     * 'medium'
     *
     * @description
     * Radius of the medium size: the lg radius token.
     ********************************************************/
    'medium':  'var(--origam-radius---lg, 12px)',
    /*********************************************************
     * 'large'
     *
     * @description
     * Radius of the large size: the xl radius token.
     ********************************************************/
    'large':   'var(--origam-radius---xl, 16px)',
    /*********************************************************
     * 'x-large'
     *
     * @description
     * Radius of the x-large size: the 2xl radius token.
     ********************************************************/
    'x-large': 'var(--origam-radius---2xl, 24px)'
}

/*********************************************************
 * UTILITY_RADIUS_FALLBACK
 *
 * @description
 * Fallback length of each radius size, used when a theme declares no
 * token for it.
 *
 * @remarks
 * An undeclared `var()` without fallback is invalid and dropped, so the
 * component's default radius would win.
 ********************************************************/
export const UTILITY_RADIUS_FALLBACK: Readonly<Record<string, string>> = {
    /*********************************************************
     * none
     *
     * @description
     * Fallback radius of the none size: 0.
     ********************************************************/
    none: '0',
    /*********************************************************
     * xs
     *
     * @description
     * Fallback radius of the xs size: 2px.
     ********************************************************/
    xs:   '2px',
    /*********************************************************
     * sm
     *
     * @description
     * Fallback radius of the sm size: 4px.
     ********************************************************/
    sm:   '4px',
    /*********************************************************
     * md
     *
     * @description
     * Fallback radius of the md size: 8px.
     ********************************************************/
    md:   '8px',
    /*********************************************************
     * lg
     *
     * @description
     * Fallback radius of the lg size: 12px.
     ********************************************************/
    lg:   '12px',
    /*********************************************************
     * xl
     *
     * @description
     * Fallback radius of the xl size: 16px.
     ********************************************************/
    xl:   '16px',
    /*********************************************************
     * '2xl'
     *
     * @description
     * Fallback radius of the 2xl size: 24px.
     ********************************************************/
    '2xl': '24px',
    /*********************************************************
     * full
     *
     * @description
     * Fallback radius of the full size: 9999px.
     ********************************************************/
    full: '9999px'
}
