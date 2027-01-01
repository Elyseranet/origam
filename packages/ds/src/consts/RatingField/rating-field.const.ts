import { KEYBOARD_VALUES } from '../../enums/Commons/hotkey.enum'

/*********************************************************
 * RATING_FIELD_MUTATING_KEYS
 *
 * @description
 * Keys that would change the value of a rating field, blocked when
 * it is `readonly` so it stays focusable.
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
 ********************************************************/
export const RATING_FIELD_ENABLED_RADIO_SELECTOR = 'input[type="radio"]:not(:disabled)'

/*********************************************************
 * RATING_FIELD_ROOT_SELECTOR
 *
 * @description
 * Selects the root element of a rating field.
 ********************************************************/
export const RATING_FIELD_ROOT_SELECTOR = '.origam-rating-field'
