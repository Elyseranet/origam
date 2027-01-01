import type { TBoxValue } from '../../types/Commons/box-value.type'
import { TColor } from '../../types/Commons/color.type'
import { TDirectionBoth } from '../../types/Commons/anchor.type'

export interface IBorderProps {
    /*********************************************************
     * border
     *
     * @description
     * Border of the component: `'none'`, `'thin'`, `'thick'`, `true` for thin, a width
     * in pixels, a `"width style color"` string, or one side name to draw only that
     * side.
     ********************************************************/
    border?: boolean | number | string | TDirectionBoth | Array<TDirectionBoth>
    /*********************************************************
     * borderTop
     *
     * @description
     * Border of the top side: `true` for thin, a width in pixels, or a `"width style
     * color"` string.
     ********************************************************/
    borderTop?: TBoxValue
    /*********************************************************
     * borderLeft
     *
     * @description
     * Border of the left side: `true` for thin, a width in pixels, or a `"width style
     * color"` string.
     ********************************************************/
    borderLeft?: TBoxValue
    /*********************************************************
     * borderBottom
     *
     * @description
     * Border of the bottom side: `true` for thin, a width in pixels, or a `"width
     * style color"` string.
     ********************************************************/
    borderBottom?: TBoxValue
    /*********************************************************
     * borderRight
     *
     * @description
     * Border of the right side: `true` for thin, a width in pixels, or a `"width style
     * color"` string.
     ********************************************************/
    borderRight?: TBoxValue
    /*********************************************************
     * borderBlock
     *
     * @description
     * Border of both block sides (top and bottom in horizontal writing), with the same
     * values as `borderTop`. It overrides `border`; a side prop such as `borderTop`
     * overrides it.
     ********************************************************/
    borderBlock?: TBoxValue
    /*********************************************************
     * borderInline
     *
     * @description
     * Border of both inline sides (left and right in horizontal writing), with the
     * same values and precedence as `borderBlock`.
     ********************************************************/
    borderInline?: TBoxValue
    /*********************************************************
     * borderInlineStart
     *
     * @description
     * Border of the inline-start side: left in left-to-right text, right in
     * right-to-left. Same values as `borderTop`; a physical side prop such as
     * `borderLeft` still overrides it.
     ********************************************************/
    borderInlineStart?: TBoxValue
    /*********************************************************
     * borderInlineEnd
     *
     * @description
     * Border of the inline-end side: right in left-to-right text, left in
     * right-to-left. Same values as `borderTop`; a physical side prop still overrides
     * it.
     ********************************************************/
    borderInlineEnd?: TBoxValue
    /*********************************************************
     * borderBlockStart
     *
     * @description
     * Border of the block-start side (top in horizontal writing). Same values as
     * `borderTop`, which overrides it.
     ********************************************************/
    borderBlockStart?: TBoxValue
    /*********************************************************
     * borderBlockEnd
     *
     * @description
     * Border of the block-end side (bottom in horizontal writing). Same values as
     * `borderTop`; `borderBottom` overrides it.
     ********************************************************/
    borderBlockEnd?: TBoxValue
    /*********************************************************
     * borderColor
     *
     * @description
     * CSS colour of the whole border. Without it, the component keeps its own border
     * colour.
     ********************************************************/
    borderColor?: string
    /*********************************************************
     * borderStyle
     *
     * @description
     * CSS line style of the border, such as `solid` or `dashed`.
     ********************************************************/
    borderStyle?: string
    /*********************************************************
     * borderTopColor
     *
     * @description
     * Colour of the top side: an intent name or a CSS colour. It overrides
     * `borderColor` and any colour written in `borderTop`. Gradients are ignored.
     ********************************************************/
    borderTopColor?: TColor
    /*********************************************************
     * borderRightColor
     *
     * @description
     * Colour of the right side: an intent name or a CSS colour. It overrides
     * `borderColor` for that side.
     ********************************************************/
    borderRightColor?: TColor
    /*********************************************************
     * borderBottomColor
     *
     * @description
     * Colour of the bottom side: an intent name or a CSS colour. It overrides
     * `borderColor` for that side.
     ********************************************************/
    borderBottomColor?: TColor
    /*********************************************************
     * borderLeftColor
     *
     * @description
     * Colour of the left side: an intent name or a CSS colour. It overrides
     * `borderColor` for that side.
     ********************************************************/
    borderLeftColor?: TColor
    /*********************************************************
     * borderInlineStartColor
     *
     * @description
     * Colour of the inline-start side: an intent name or a CSS colour. A physical side
     * colour such as `borderLeftColor` overrides it. Gradients are ignored.
     ********************************************************/
    borderInlineStartColor?: TColor
    /*********************************************************
     * borderInlineEndColor
     *
     * @description
     * Colour of the inline-end side: an intent name or a CSS colour. A physical side
     * colour such as `borderRightColor` overrides it.
     ********************************************************/
    borderInlineEndColor?: TColor
    /*********************************************************
     * borderBlockStartColor
     *
     * @description
     * Colour of the block-start side: an intent name or a CSS colour. `borderTopColor`
     * overrides it.
     ********************************************************/
    borderBlockStartColor?: TColor
    /*********************************************************
     * borderBlockEndColor
     *
     * @description
     * Colour of the block-end side: an intent name or a CSS colour.
     * `borderBottomColor` overrides it.
     ********************************************************/
    borderBlockEndColor?: TColor
}
