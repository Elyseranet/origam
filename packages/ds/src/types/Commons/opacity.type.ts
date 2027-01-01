/*********************************************************
 * TOpacity
 *
 * @description
 * Value of the `opacity` prop: a number up to 1 is a CSS fraction, above 1 it
 * is a percentage (`70`), and a string such as `'50%'` is used as is.
 *
 * @remarks
 * The split is at 1 so that `opacity={1}` stays opaque; write `'1%'` for one
 * percent.
 ********************************************************/
export type TOpacity = number | string
