export enum POSITION {
    /*********************************************************
     * STATIC
     *
     * @description
     * Default flow position — top/left/right/bottom/z-index have no effect.
     ********************************************************/
    STATIC = 'static',
    /*********************************************************
     * RELATIVE
     *
     * @description
     * Element is offset relative to its normal position in the flow.
     ********************************************************/
    RELATIVE = 'relative',
    /*********************************************************
     * FIXED
     *
     * @description
     * Element is removed from flow and positioned relative to the viewport.
     ********************************************************/
    FIXED = 'fixed',
    /*********************************************************
     * ABSOLUTE
     *
     * @description
     * Element is removed from flow and positioned relative to its closest positioned ancestor.
     ********************************************************/
    ABSOLUTE = 'absolute',
    /*********************************************************
     * STICKY
     *
     * @description
     * Element is treated as relative until it crosses a defined scroll threshold, then fixed.
     ********************************************************/
    STICKY = 'sticky'
}
