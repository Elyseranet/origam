export enum PARALLAX_ELEMENT_TYPE {
    /** Applies a uniform scale transform on both axes. */
    SCALE = 'scale',
    /** Applies a horizontal scale transform (scaleX). */
    SCALE_X = 'scaleX',
    /** Applies a vertical scale transform (scaleY). */
    SCALE_Y = 'scaleY',
    /** Applies a translate transform — moves the element along the scroll axis. */
    TRANSLATE = 'translate',
    /** Applies a rotation transform driven by scroll/motion progress. */
    ROTATE = 'rotate',
    /** Simulates depth — combines translateZ and scale to produce a 3-D perspective shift. */
    DEPTH = 'depth',
    /** Inverted depth — element appears to recede as the user scrolls forward. */
    DEPTH_INV = 'depth_inv',
    /** Custom transform — consumer provides a transform function via the element config. */
    CUSTOM = 'custom'
}
