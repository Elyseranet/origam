/*********************************************************
 * TBoxValue
 *
 * @description
 * Value of a per-corner or per-side box prop: a number, a string or a boolean.
 ********************************************************/
export type TBoxValue =
    /*********************************************************
     * boolean
     *
     * @description
     * Turns the property on or off.
     ********************************************************/
    boolean |
    /*********************************************************
     * number
     *
     * @description
     * A numeric value.
     ********************************************************/
    number |
    /*********************************************************
     * string
     *
     * @description
     * A named size or CSS value.
     ********************************************************/
    string
