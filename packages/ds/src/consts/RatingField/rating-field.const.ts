import { KEYBOARD_VALUES } from '../../enums/Commons/hotkey.enum'

/*********************************************************
 * RATING_FIELD_MUTATING_KEYS
 *
 * @description
 * Keys whose NATIVE default action changes the selection of a radio group.
 * Measured in Chromium on a bare `<input type="radio">` group, no JS at all:
 * `ArrowRight` / `ArrowDown` move focus AND check the next radio (wrapping),
 * `ArrowLeft` / `ArrowUp` do the same backwards, `Space` checks the focused
 * radio when it is not already checked, and `Home` / `End` / `Enter` are
 * no-ops.
 *
 * @description
 * All of the above are cancelable from a `keydown` listener — verified: with
 * `preventDefault()` on every `Arrow*`, focus and `:checked` both stayed put.
 * That is what lets `readonly` keep the group REACHABLE (focus visible,
 * announced) while staying inert, instead of dropping it out of the tab order.
 *
 * @description
 * ⚠️ `Space` is `' '` in `KeyboardEvent.key`, NOT `'Space'` — that spelling is
 * `KeyboardEvent.code`. `KEYBOARD_VALUES.SPACE` carries the `code` form and
 * would never match here; `KEYBOARD_VALUES.EMPTY` is the `key` one.
 ********************************************************/
export const RATING_FIELD_MUTATING_KEYS: string[] = [
    KEYBOARD_VALUES.UP,
    KEYBOARD_VALUES.DOWN,
    KEYBOARD_VALUES.LEFT,
    KEYBOARD_VALUES.RIGHT,
    KEYBOARD_VALUES.HOME,
    KEYBOARD_VALUES.END,
    KEYBOARD_VALUES.EMPTY
]

/*********************************************************
 * RATING_FIELD_ENABLED_RADIO_SELECTOR / RATING_FIELD_ROOT_SELECTOR
 *
 * @description
 * The radios a keyboard user can actually reach inside the group. `:disabled`
 * radios are excluded by the browser from both the tab order and the arrow
 * cycle, so `Home` / `End` must skip them too.
 *
 * @description
 * The root BEM block, used to walk up from a focused radio to its group.
 ********************************************************/
export const RATING_FIELD_ENABLED_RADIO_SELECTOR = 'input[type="radio"]:not(:disabled)'

export const RATING_FIELD_ROOT_SELECTOR = '.origam-rating-field'

/*********************************************************
 * Default rating field icons
 *
 * @description
 * SVG paths from @mdi/js 7.4.47 (Apache-2.0), see ATTRIBUTION.md. Embedded so the
 * icons show without the MDI font (#2098).
 ********************************************************/
export const RATING_FIELD_CLOSE_CIRCLE_OUTLINE_ICON = 'M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2C6.47,2 2,6.47 2,12C2,17.53 6.47,22 12,22C17.53,22 22,17.53 22,12C22,6.47 17.53,2 12,2M14.59,8L12,10.59L9.41,8L8,9.41L10.59,12L8,14.59L9.41,16L12,13.41L14.59,16L16,14.59L13.41,12L16,9.41L14.59,8Z'
export const RATING_FIELD_STAR_ICON = 'M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z'
export const RATING_FIELD_STAR_OUTLINE_ICON = 'M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z'
