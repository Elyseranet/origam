/*********************************************************
 * TElevation
 *
 * @description
 * Value of the `elevation` prop: a shadow step (`none`, `xs` to `3xl`), a
 * number from 0 to 24 mapped onto those steps, or any CSS `box-shadow` value.
 *
 * @remarks
 * A loose `number | string` on purpose: `useElevation` tells the three
 * shapes apart at runtime.
 ********************************************************/
export type TElevation =
    /*********************************************************
     * number
     *
     * @description
     * An elevation level from 0 to 24.
     ********************************************************/
    number |
    /*********************************************************
     * string
     *
     * @description
     * A shadow step name or CSS box-shadow value.
     ********************************************************/
    string
