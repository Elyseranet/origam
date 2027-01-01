export interface IDimensionProps {
    /*********************************************************
     * height
     *
     * @description
     * Height: a number in pixels or any CSS value.
     ********************************************************/
    height?: number | string
    /** Maximum height: a number in pixels or any CSS value. */
    maxHeight?: number | string
    /** Maximum width: a number in pixels or any CSS value. */
    maxWidth?: number | string
    /** Minimum height: a number in pixels or any CSS value. */
    minHeight?: number | string
    /** Minimum width: a number in pixels or any CSS value. */
    minWidth?: number | string
    /*********************************************************
     * width
     *
     * @description
     * Width: a number in pixels or any CSS value.
     ********************************************************/
    width?: number | string
}
