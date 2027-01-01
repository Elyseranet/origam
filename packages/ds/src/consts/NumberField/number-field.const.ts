/*********************************************************
 * NUMBER_FIELD_DEFAULT_HOLD_DELAY
 *
 * @description
 * Default `holdDelay`: time in milliseconds a button must be held
 * before the value starts repeating.
 *
 * @remarks
 * 500 is the usual key auto-repeat delay. `withDefaults()` repeats the
 * literal, since it cannot resolve an imported const.
 ********************************************************/
export const NUMBER_FIELD_DEFAULT_HOLD_DELAY = 500

/*********************************************************
 * NUMBER_FIELD_DEFAULT_HOLD_REPEAT
 *
 * @description
 * Default `holdRepeat`: time in milliseconds between two repeated
 * increments.
 *
 * @remarks
 * 20 increments per second; same inline literal in `withDefaults()`.
 ********************************************************/
export const NUMBER_FIELD_DEFAULT_HOLD_REPEAT = 50
