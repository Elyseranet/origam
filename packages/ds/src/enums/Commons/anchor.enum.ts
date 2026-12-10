export enum BLOCK {
    TOP = 'top',
    BOTTOM = 'bottom',
}

/**
 * PHYSICAL inline edges (left / right), the horizontal twin of `BLOCK`. They do not flip in RTL:
 * the writing-mode-relative pair is `START_END` below (#1412).
 */
export enum INLINE {
    LEFT = 'left',
    RIGHT = 'right'
}

export enum START_END {
    START = 'start',
    END = 'end',
}