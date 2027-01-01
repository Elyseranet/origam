import type { TPosition } from '../../types/Commons/position.type'

export interface IPositionProps {
    /*********************************************************
     * position
     *
     * @description
     * CSS `position`: `static`, `relative`, `fixed`, `absolute` or `sticky`.
     ********************************************************/
    position?: TPosition

    /*********************************************************
     * top
     *
     * @description
     * Offset from the top: a number in pixels or a CSS value.
     ********************************************************/
    top?: number | string
    /*********************************************************
     * bottom
     *
     * @description
     * Offset from the bottom: a number in pixels or a CSS value.
     ********************************************************/
    bottom?: number | string
    /*********************************************************
     * left
     *
     * @description
     * Offset from the left: a number in pixels or a CSS value.
     ********************************************************/
    left?: number | string
    /*********************************************************
     * right
     *
     * @description
     * Offset from the right: a number in pixels or a CSS value.
     ********************************************************/
    right?: number | string
}
