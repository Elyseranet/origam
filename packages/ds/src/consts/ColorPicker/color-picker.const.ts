

/*********************************************************
 * Direct import
 *
 * @description
 * ⛔ Not from the `../../utils` barrel: `consts` and `utils` import each other,
 * and these functions would be `undefined` when `utils` is loaded first.
 ********************************************************/

export const COLOR_NULL = {h: 0, s: 0, v: 0, a: 1}
