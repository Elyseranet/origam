import { BORDER_LOGICAL_AXIS, BORDER_STYLE } from '../../enums/Commons/border.enum'

/*********************************************************
 * TBorderStyle
 *
 * @description
 * CSS `border-style` keyword.
 ********************************************************/
export type TBorderStyle = `${BORDER_STYLE}`

/*********************************************************
 * TBorderLogicalAxis
 *
 * @description
 * Logical border axis, `block` or `inline`, used by the `borderBlock` and
 * `borderInline` props.
 ********************************************************/
export type TBorderLogicalAxis = `${BORDER_LOGICAL_AXIS}`

/*********************************************************
 * TBorderWidthKeyword
 *
 * @description
 * Named border widths: `none`, `thin` or `thick`.
 *
 * @remarks
 * Keep the union narrow: a `value is string` guard would subtract every
 * string, directions and free-form values included, from the other branch.
 ********************************************************/
export type TBorderWidthKeyword =
    /*********************************************************
     * 'none'
     *
     * @description
     * No border width.
     ********************************************************/
    'none' |
    /*********************************************************
     * 'thin'
     *
     * @description
     * Thin border.
     ********************************************************/
    'thin' |
    /*********************************************************
     * 'thick'
     *
     * @description
     * Thick border.
     ********************************************************/
    'thick'
