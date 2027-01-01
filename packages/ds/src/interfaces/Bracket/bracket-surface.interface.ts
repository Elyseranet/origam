import type {
    TBracketBorder,
    TBracketColor,
    TBracketElevation,
    TBracketRounded
} from '../../types/Bracket/bracket.type'

/*********************************************************
 * IBracketSurfaceInput
 *
 * @description
 * Surface settings of a bracket match card (background, radius, shadow and border),
 * applied to each card rather than to the bracket root.
 *
 * @remarks
 * Does not extend `IBorderProps` on purpose: its array edge selector is
 * resolved by `useBorder` on the root and cannot be expressed by the
 * `--origam-bracket-match---*` custom properties, so it would be typed but
 * ignored. The value types still derive from the Commons vocabulary
 * (`TBracket*`). Directional radius and border props target the card too.
 ********************************************************/
export interface IBracketSurfaceInput {
    /*********************************************************
     * bgColor
     *
     * @description
     * Background of the match cards, also kept on hover. An intent name or a CSS
     * colour.
     ********************************************************/
    bgColor?: TBracketColor
    /*********************************************************
     * rounded
     *
     * @description
     * Corner radius of the match cards: a radius step, a number or a CSS length.
     ********************************************************/
    rounded?: TBracketRounded
    /*********************************************************
     * elevation
     *
     * @description
     * Shadow of the match cards: a shadow step, a number or a CSS `box-shadow` string.
     ********************************************************/
    elevation?: TBracketElevation
    /*********************************************************
     * border
     *
     * @description
     * Border width of the match cards: `'none'`, `'thin'`, `'thick'`, `true` for thin,
     * a number or a CSS length.
     ********************************************************/
    border?: TBracketBorder
    /*********************************************************
     * borderColor
     *
     * @description
     * Border colour of the match cards. An intent name or a CSS colour.
     ********************************************************/
    borderColor?: TBracketColor
    /*********************************************************
     * borderStyle
     *
     * @description
     * Border style of the match cards. `'dashed'` and `'dotted'` also map to a dash
     * pattern for SVG strokes.
     ********************************************************/
    borderStyle?: string | null

    /*********************************************************
     * roundedTopLeft
     *
     * @description
     * Radius of the top-left corner of the match cards.
     ********************************************************/
    roundedTopLeft?: TBracketRounded
    /*********************************************************
     * roundedTopRight
     *
     * @description
     * Radius of the top-right corner of the match cards.
     ********************************************************/
    roundedTopRight?: TBracketRounded
    /*********************************************************
     * roundedBottomLeft
     *
     * @description
     * Radius of the bottom-left corner of the match cards.
     ********************************************************/
    roundedBottomLeft?: TBracketRounded
    /*********************************************************
     * roundedBottomRight
     *
     * @description
     * Radius of the bottom-right corner of the match cards.
     ********************************************************/
    roundedBottomRight?: TBracketRounded

    /*********************************************************
     * borderTop
     *
     * @description
     * Border width of the top side of the match cards.
     ********************************************************/
    borderTop?: TBracketBorder
    /*********************************************************
     * borderRight
     *
     * @description
     * Border width of the right side of the match cards.
     ********************************************************/
    borderRight?: TBracketBorder
    /*********************************************************
     * borderBottom
     *
     * @description
     * Border width of the bottom side of the match cards.
     ********************************************************/
    borderBottom?: TBracketBorder
    /*********************************************************
     * borderLeft
     *
     * @description
     * Border width of the left side of the match cards.
     ********************************************************/
    borderLeft?: TBracketBorder
    /*********************************************************
     * borderBlock
     *
     * @description
     * Border width of both block sides (top and bottom in horizontal writing) of the
     * match cards.
     ********************************************************/
    borderBlock?: TBracketBorder
    /*********************************************************
     * borderInline
     *
     * @description
     * Border width of both inline sides (left and right in horizontal writing) of the
     * match cards.
     ********************************************************/
    borderInline?: TBracketBorder

    /*********************************************************
     * borderTopColor
     *
     * @description
     * Border colour of the top side of the match cards.
     ********************************************************/
    borderTopColor?: TBracketColor
    /*********************************************************
     * borderRightColor
     *
     * @description
     * Border colour of the right side of the match cards.
     ********************************************************/
    borderRightColor?: TBracketColor
    /*********************************************************
     * borderBottomColor
     *
     * @description
     * Border colour of the bottom side of the match cards.
     ********************************************************/
    borderBottomColor?: TBracketColor
    /*********************************************************
     * borderLeftColor
     *
     * @description
     * Border colour of the left side of the match cards.
     ********************************************************/
    borderLeftColor?: TBracketColor

    /*********************************************************
     * roundedStartStart
     *
     * @description
     * Radius of the block-start, inline-start corner of the match cards.
     ********************************************************/
    roundedStartStart?: TBracketRounded
    /*********************************************************
     * roundedStartEnd
     *
     * @description
     * Radius of the block-start, inline-end corner of the match cards.
     ********************************************************/
    roundedStartEnd?: TBracketRounded
    /*********************************************************
     * roundedEndStart
     *
     * @description
     * Radius of the block-end, inline-start corner of the match cards.
     ********************************************************/
    roundedEndStart?: TBracketRounded
    /*********************************************************
     * roundedEndEnd
     *
     * @description
     * Radius of the block-end, inline-end corner of the match cards.
     ********************************************************/
    roundedEndEnd?: TBracketRounded

    /*********************************************************
     * borderInlineStart
     *
     * @description
     * Border width of the inline-start side of the match cards.
     ********************************************************/
    borderInlineStart?: TBracketBorder
    /*********************************************************
     * borderInlineEnd
     *
     * @description
     * Border width of the inline-end side of the match cards.
     ********************************************************/
    borderInlineEnd?: TBracketBorder
    /*********************************************************
     * borderInlineStartColor
     *
     * @description
     * Border colour of the inline-start side of the match cards.
     ********************************************************/
    borderInlineStartColor?: TBracketColor
    /*********************************************************
     * borderInlineEndColor
     *
     * @description
     * Border colour of the inline-end side of the match cards.
     ********************************************************/
    borderInlineEndColor?: TBracketColor

    /*********************************************************
     * borderBlockStart
     *
     * @description
     * Border width of the block-start side of the match cards.
     ********************************************************/
    borderBlockStart?: TBracketBorder
    /*********************************************************
     * borderBlockEnd
     *
     * @description
     * Border width of the block-end side of the match cards.
     ********************************************************/
    borderBlockEnd?: TBracketBorder

    /*********************************************************
     * borderBlockStartColor
     *
     * @description
     * Border colour of the block-start side of the match cards.
     ********************************************************/
    borderBlockStartColor?: TBracketColor
    /*********************************************************
     * borderBlockEndColor
     *
     * @description
     * Border colour of the block-end side of the match cards.
     ********************************************************/
    borderBlockEndColor?: TBracketColor
}
