export enum BLOCK {
    /** Anchor or position at the top of the block axis. */
    TOP = 'top',
    /** Anchor or position at the bottom of the block axis. */
    BOTTOM = 'bottom',
}

/**
 * PHYSICAL inline edges (left / right), the horizontal twin of `BLOCK`. They do not flip in RTL:
 * the writing-mode-relative pair is `START_END` below (#1412).
 */
export enum INLINE {
    /** Anchor or position element to the left. */
    LEFT = 'left',
    /** Anchor or position element to the right. */
    RIGHT = 'right'
}

export enum START_END {
    /** Logical start — maps to left in LTR and right in RTL. */
    START = 'start',
    /** Logical end — maps to right in LTR and left in RTL. */
    END = 'end',
}