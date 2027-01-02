import type { TPosition } from '../../types/Commons/position.type'

export interface IPositionProps {
    /** CSS `position`: `static`, `relative`, `fixed`, `absolute` or `sticky`. */
    position?: TPosition

    /** Offset from the top: a number in pixels or a CSS value. */
    top?: number | string
    /** Offset from the bottom: a number in pixels or a CSS value. */
    bottom?: number | string
    /** Offset from the left: a number in pixels or a CSS value. */
    left?: number | string
    /** Offset from the right: a number in pixels or a CSS value. */
    right?: number | string
}
