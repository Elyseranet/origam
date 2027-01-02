/*********************************************************
 * TBackdropBlur
 *
 * @description
 * Value of the `backdropBlur` prop: a step name (`xs` to `xl`), `true` for
 * `md`, a number of pixels or a CSS length. `false`, `null` or nothing apply
 * no filter.
 *
 * @remarks
 * No value means no declaration, not `backdrop-filter: none`, which would
 * erase a blur the component paints itself.
 ********************************************************/
export type TBackdropBlur =
    /*********************************************************
     * boolean
     *
     * @description
     * true applies the md blur; false applies none.
     ********************************************************/
    boolean |
    /*********************************************************
     * number
     *
     * @description
     * Blur radius in pixels.
     ********************************************************/
    number |
    /*********************************************************
     * string
     *
     * @description
     * A blur step name (xs to xl) or a CSS length.
     ********************************************************/
    string
