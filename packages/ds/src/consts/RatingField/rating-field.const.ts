import { KEYBOARD_VALUES } from '../../enums/Commons/hotkey.enum'

/*********************************************************
 * RATING_FIELD_MUTATING_KEYS
 *
 * @description
 * Keys that would change the value of a rating field, blocked when
 * it is `readonly` so it stays focusable.
 *
 * @remarks
 * Natively, arrows move and check the next radio and Space checks the
 * focused one (Home, End and Enter do nothing); `preventDefault()` on
 * `keydown` cancels it while keeping the group in the tab order. Use
 * `KEYBOARD_VALUES.EMPTY` (`' '`, the `key` value), not `SPACE` (`'Space'`,
 * the `code` value), which would never match.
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
 * RATING_FIELD_ENABLED_RADIO_SELECTOR
 *
 * @description
 * Selects the enabled radios of a rating field, the ones keyboard
 * navigation can reach.
 *
 * @remarks
 * The browser excludes disabled radios from tab order and arrow cycle, so
 * `Home` / `End` must skip them too.
 ********************************************************/
export const RATING_FIELD_ENABLED_RADIO_SELECTOR = 'input[type="radio"]:not(:disabled)'

/*********************************************************
 * RATING_FIELD_ROOT_SELECTOR
 *
 * @description
 * Selects the root element of a rating field.
 ********************************************************/
export const RATING_FIELD_ROOT_SELECTOR = '.origam-rating-field'
