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
 ********************************************************/
export const SPACING_SCALE_STEPS: ReadonlyArray<string> = [
    '0', '1', '2', '3', '4', '5', '6', '8', '10', '12'
]

/*********************************************************
 * PADDING_POSITION_MAP
 *
 * @description
 * Maps each physical side to its `padding` prop.
 ********************************************************/
export const PADDING_POSITION_MAP: ReadonlyArray<{ side: TDirectionBoth, prop: 'paddingTop' | 'paddingRight' | 'paddingBottom' | 'paddingLeft' }> = [
    {side: BLOCK.TOP, prop: 'paddingTop'},
    {side: INLINE.RIGHT, prop: 'paddingRight'},
    {side: BLOCK.BOTTOM, prop: 'paddingBottom'},
    {side: INLINE.LEFT, prop: 'paddingLeft'},
] as const

/*********************************************************
 * PADDING_LOGICAL_AXIS_MAP
 *
 * @description
 * Maps the logical axes to the `paddingBlock` and `paddingInline`
 * props.
 ********************************************************/
export const PADDING_LOGICAL_AXIS_MAP: ReadonlyArray<{ axis: TBorderLogicalAxis, prop: 'paddingBlock' | 'paddingInline' }> = [
    {axis: BORDER_LOGICAL_AXIS.BLOCK, prop: 'paddingBlock'},
    {axis: BORDER_LOGICAL_AXIS.INLINE, prop: 'paddingInline'},
] as const

/*********************************************************
 * PADDING_LOGICAL_SIDE_MAP
 *
 * @description
 * Maps each logical edge to its `padding` prop, such as
 * `paddingInlineStart`.
 ********************************************************/
export const PADDING_LOGICAL_SIDE_MAP: ReadonlyArray<{ side: TLogicalSide, prop: 'paddingBlockStart' | 'paddingBlockEnd' | 'paddingInlineStart' | 'paddingInlineEnd' }> = [
    {side: `${BORDER_LOGICAL_AXIS.BLOCK}-${START_END.START}`, prop: 'paddingBlockStart'},
    {side: `${BORDER_LOGICAL_AXIS.BLOCK}-${START_END.END}`, prop: 'paddingBlockEnd'},
    {side: `${BORDER_LOGICAL_AXIS.INLINE}-${START_END.START}`, prop: 'paddingInlineStart'},
    {side: `${BORDER_LOGICAL_AXIS.INLINE}-${START_END.END}`, prop: 'paddingInlineEnd'},
] as const

/*********************************************************
 * MARGIN_POSITION_MAP
 *
 * @description
 * Maps each physical side to its `margin` prop.
 ********************************************************/
export const MARGIN_POSITION_MAP: ReadonlyArray<{ side: TDirectionBoth, prop: 'marginTop' | 'marginRight' | 'marginBottom' | 'marginLeft' }> = [
    {side: BLOCK.TOP, prop: 'marginTop'},
    {side: INLINE.RIGHT, prop: 'marginRight'},
    {side: BLOCK.BOTTOM, prop: 'marginBottom'},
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
    {axis: BORDER_LOGICAL_AXIS.BLOCK, prop: 'marginBlock'},
    {axis: BORDER_LOGICAL_AXIS.INLINE, prop: 'marginInline'},
] as const

/*********************************************************
 * MARGIN_LOGICAL_SIDE_MAP
 *
 * @description
 * Maps each logical edge to its `margin` prop, such as
 * `marginInlineStart`.
 ********************************************************/
export const MARGIN_LOGICAL_SIDE_MAP: ReadonlyArray<{ side: TLogicalSide, prop: 'marginBlockStart' | 'marginBlockEnd' | 'marginInlineStart' | 'marginInlineEnd' }> = [
    {side: `${BORDER_LOGICAL_AXIS.BLOCK}-${START_END.START}`, prop: 'marginBlockStart'},
    {side: `${BORDER_LOGICAL_AXIS.BLOCK}-${START_END.END}`, prop: 'marginBlockEnd'},
    {side: `${BORDER_LOGICAL_AXIS.INLINE}-${START_END.START}`, prop: 'marginInlineStart'},
    {side: `${BORDER_LOGICAL_AXIS.INLINE}-${START_END.END}`, prop: 'marginInlineEnd'},
] as const

/*********************************************************
 * ROUNDED_CORNER_MAP
 *
 * @description
 * Maps each physical corner to its `rounded` prop.
 ********************************************************/
export const ROUNDED_CORNER_MAP: ReadonlyArray<{ corner: string, prop: 'roundedTopLeft' | 'roundedTopRight' | 'roundedBottomLeft' | 'roundedBottomRight' }> = [
    {corner: 'top-left', prop: 'roundedTopLeft'},
    {corner: 'top-right', prop: 'roundedTopRight'},
    {corner: 'bottom-left', prop: 'roundedBottomLeft'},
    {corner: 'bottom-right', prop: 'roundedBottomRight'},
] as const

/*********************************************************
 * ROUNDED_LOGICAL_CORNER_MAP
 *
 * @description
 * Maps each logical corner to its `rounded` prop, such as
 * `roundedStartStart`.
 ********************************************************/
export const ROUNDED_LOGICAL_CORNER_MAP: ReadonlyArray<{ corner: TLogicalCorner, prop: 'roundedStartStart' | 'roundedStartEnd' | 'roundedEndStart' | 'roundedEndEnd' }> = [
    {corner: `${START_END.START}-${START_END.START}`, prop: 'roundedStartStart'},
    {corner: `${START_END.START}-${START_END.END}`, prop: 'roundedStartEnd'},
    {corner: `${START_END.END}-${START_END.START}`, prop: 'roundedEndStart'},
    {corner: `${START_END.END}-${START_END.END}`, prop: 'roundedEndEnd'},
] as const

/*********************************************************
 * NAMED_RADIUS_TOKEN
 *
 * @description
 * Radius token of each named size, from `x-small` to `x-large`,
 * shared by `rounded` and the per-corner props.
 ********************************************************/
export const NAMED_RADIUS_TOKEN: Readonly<Record<string, string>> = {
    'x-small': 'var(--origam-radius---xs, 2px)',
    'small':   'var(--origam-radius---sm, 4px)',
    'default': 'var(--origam-radius---md, 8px)',
    'medium':  'var(--origam-radius---lg, 12px)',
    'large':   'var(--origam-radius---xl, 16px)',
    'x-large': 'var(--origam-radius---2xl, 24px)'
}

/*********************************************************
 * UTILITY_RADIUS_FALLBACK
 *
 * @description
 * Fallback length of each radius size, used when a theme declares no
 * token for it.
 ********************************************************/
export const UTILITY_RADIUS_FALLBACK: Readonly<Record<string, string>> = {
    none: '0',
    xs:   '2px',
    sm:   '4px',
    md:   '8px',
    lg:   '12px',
    xl:   '16px',
    '2xl': '24px',
    full: '9999px'
}
