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
    /**
     * Background of the match cards, also kept on hover. An intent name or a CSS
     * colour.
     */
    bgColor?: TBracketColor
    /** Corner radius of the match cards: a radius step, a number or a CSS length. */
    rounded?: TBracketRounded
    /** Shadow of the match cards: a shadow step, a number or a CSS `box-shadow` string. */
    elevation?: TBracketElevation
    /**
     * Border width of the match cards: `'none'`, `'thin'`, `'thick'`, `true` for thin,
     * a number or a CSS length.
     */
    border?: TBracketBorder
    /** Border colour of the match cards. An intent name or a CSS colour. */
    borderColor?: TBracketColor
    /**
     * Border style of the match cards. `'dashed'` and `'dotted'` also map to a dash
     * pattern for SVG strokes.
     */
    borderStyle?: string | null

    /** Radius of the top-left corner of the match cards. */
    roundedTopLeft?: TBracketRounded
    /** Radius of the top-right corner of the match cards. */
    roundedTopRight?: TBracketRounded
    /** Radius of the bottom-left corner of the match cards. */
    roundedBottomLeft?: TBracketRounded
    /** Radius of the bottom-right corner of the match cards. */
    roundedBottomRight?: TBracketRounded

    /** Border width of the top side of the match cards. */
    borderTop?: TBracketBorder
    /** Border width of the right side of the match cards. */
    borderRight?: TBracketBorder
    /** Border width of the bottom side of the match cards. */
    borderBottom?: TBracketBorder
    /** Border width of the left side of the match cards. */
    borderLeft?: TBracketBorder
    /**
     * Border width of both block sides (top and bottom in horizontal writing) of the
     * match cards.
     */
    borderBlock?: TBracketBorder
    /**
     * Border width of both inline sides (left and right in horizontal writing) of the
     * match cards.
     */
    borderInline?: TBracketBorder

    /** Border colour of the top side of the match cards. */
    borderTopColor?: TBracketColor
    /** Border colour of the right side of the match cards. */
    borderRightColor?: TBracketColor
    /** Border colour of the bottom side of the match cards. */
    borderBottomColor?: TBracketColor
    /** Border colour of the left side of the match cards. */
    borderLeftColor?: TBracketColor

    /** Radius of the block-start, inline-start corner of the match cards. */
    roundedStartStart?: TBracketRounded
    /** Radius of the block-start, inline-end corner of the match cards. */
    roundedStartEnd?: TBracketRounded
    /** Radius of the block-end, inline-start corner of the match cards. */
    roundedEndStart?: TBracketRounded
    /** Radius of the block-end, inline-end corner of the match cards. */
    roundedEndEnd?: TBracketRounded

    /** Border width of the inline-start side of the match cards. */
    borderInlineStart?: TBracketBorder
    /** Border width of the inline-end side of the match cards. */
    borderInlineEnd?: TBracketBorder
    /** Border colour of the inline-start side of the match cards. */
    borderInlineStartColor?: TBracketColor
    /** Border colour of the inline-end side of the match cards. */
    borderInlineEndColor?: TBracketColor

    /** Border width of the block-start side of the match cards. */
    borderBlockStart?: TBracketBorder
    /** Border width of the block-end side of the match cards. */
    borderBlockEnd?: TBracketBorder

    /** Border colour of the block-start side of the match cards. */
    borderBlockStartColor?: TBracketColor
    /** Border colour of the block-end side of the match cards. */
    borderBlockEndColor?: TBracketColor
}
