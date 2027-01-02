export enum POSITION {
    /** Default flow position — top/left/right/bottom/z-index have no effect. */
    STATIC = 'static',
    /** Element is offset relative to its normal position in the flow. */
    RELATIVE = 'relative',
    /** Element is removed from flow and positioned relative to the viewport. */
    FIXED = 'fixed',
    /** Element is removed from flow and positioned relative to its closest positioned ancestor. */
    ABSOLUTE = 'absolute',
    /** Element is treated as relative until it crosses a defined scroll threshold, then fixed. */
    STICKY = 'sticky'
}
