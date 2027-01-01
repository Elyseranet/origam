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

/*********************************************************
 * Default number field icons
 *
 * @description
 * SVG paths from @mdi/js 7.4.47 (Apache-2.0), see ATTRIBUTION.md. Embedded so the
 * icons show without the MDI font (#2098).
 ********************************************************/
export const NUMBER_FIELD_MINUS_ICON = 'M19,13H5V11H19V13Z'
export const NUMBER_FIELD_PLUS_ICON = 'M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z'
