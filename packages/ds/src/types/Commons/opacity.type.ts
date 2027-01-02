/*********************************************************
 * TOpacity
 *
 * @description
 * Value of the `opacity` prop: a number up to 1 is a CSS fraction, above 1 it
 * is a percentage (`70`), and a string such as `'50%'` is used as is.
 *
 * Number and string shapes are told apart by `useOpacity`, not by
 * the type. The percent scale is the one that names the token rungs
 * (`70` is rung `70`).
 *
 * @remarks
 * The split is at 1 so that `opacity={1}` stays opaque; write `'1%'` for one
 * percent.
 ********************************************************/
export type TOpacity =
    /*********************************************************
     * number
     *
     * @description
     * A fraction up to 1, or a percentage above 1.
     ********************************************************/
    number |
    /*********************************************************
     * string
     *
     * @description
     * A CSS opacity or percentage string.
     ********************************************************/
    string
