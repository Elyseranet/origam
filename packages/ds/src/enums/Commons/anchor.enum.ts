export enum BLOCK {
    /*********************************************************
     * TOP
     *
     * @description
     * Anchor or position at the top of the block axis.
     ********************************************************/
    TOP = 'top',
    /*********************************************************
     * BOTTOM
     *
     * @description
     * Anchor or position at the bottom of the block axis.
     ********************************************************/
    BOTTOM = 'bottom',
}

/**
 * PHYSICAL inline edges (left / right), the horizontal twin of `BLOCK`. They do not flip in RTL:
 * the writing-mode-relative pair is `START_END` below (#1412).
 */
export enum INLINE {
    /*********************************************************
     * LEFT
     *
     * @description
     * Anchor or position element to the left.
     ********************************************************/
    LEFT = 'left',
    /*********************************************************
     * RIGHT
     *
     * @description
     * Anchor or position element to the right.
     ********************************************************/
    RIGHT = 'right'
}

export enum START_END {
    /*********************************************************
     * START
     *
     * @description
     * Logical start — maps to left in LTR and right in RTL.
     ********************************************************/
    START = 'start',
    /*********************************************************
     * END
     *
     * @description
     * Logical end — maps to right in LTR and left in RTL.
     ********************************************************/
    END = 'end',
}