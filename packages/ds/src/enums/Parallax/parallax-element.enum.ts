export enum PARALLAX_ELEMENT_TYPE {
    /*********************************************************
     * SCALE
     *
     * @description
     * Applies a uniform scale transform on both axes.
     ********************************************************/
    SCALE = 'scale',
    /*********************************************************
     * SCALE_X
     *
     * @description
     * Applies a horizontal scale transform (scaleX).
     ********************************************************/
    SCALE_X = 'scaleX',
    /*********************************************************
     * SCALE_Y
     *
     * @description
     * Applies a vertical scale transform (scaleY).
     ********************************************************/
    SCALE_Y = 'scaleY',
    /*********************************************************
     * TRANSLATE
     *
     * @description
     * Applies a translate transform — moves the element along the scroll axis.
     ********************************************************/
    TRANSLATE = 'translate',
    /*********************************************************
     * ROTATE
     *
     * @description
     * Applies a rotation transform driven by scroll/motion progress.
     ********************************************************/
    ROTATE = 'rotate',
    /*********************************************************
     * DEPTH
     *
     * @description
     * Simulates depth — combines translateZ and scale to produce a 3-D perspective shift.
     ********************************************************/
    DEPTH = 'depth',
    /*********************************************************
     * DEPTH_INV
     *
     * @description
     * Inverted depth — element appears to recede as the user scrolls forward.
     ********************************************************/
    DEPTH_INV = 'depth_inv',
    /*********************************************************
     * CUSTOM
     *
     * @description
     * Custom transform — consumer provides a transform function via the element config.
     ********************************************************/
    CUSTOM = 'custom'
}
