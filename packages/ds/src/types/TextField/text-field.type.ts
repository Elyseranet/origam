import type { BUILT_IN_PATTERN, PATTERN_VALIDATOR } from '../../enums/TextField/text-field.enum'
import type { IMaskOptions } from '../../interfaces/Commons/mask.interface'
import OrigamTextField from '../../components/TextField/OrigamTextField.vue'
import { MASK_TOKEN_KIND, TEXT_FIELD_TYPE } from '../../enums/TextField/text-field.enum'
import type { TAnyString } from '../Commons/commons.type'

/*********************************************************
 * TTextFieldType
 *
 * @description
 * Native input type of a text field.
 ********************************************************/
export type TTextFieldType = `${TEXT_FIELD_TYPE}`

/*********************************************************
 * TTextFieldInputMode
 *
 * @description
 * Value of the native `inputmode` attribute, which picks the virtual keyboard.
 ********************************************************/
export type TTextFieldInputMode =
    /*********************************************************
     * 'none'
     *
     * @description
     * No virtual keyboard.
     ********************************************************/
    'none' |
    /*********************************************************
     * 'text'
     *
     * @description
     * Standard text keyboard.
     ********************************************************/
    'text' |
    /*********************************************************
     * 'decimal'
     *
     * @description
     * Keypad with a decimal separator.
     ********************************************************/
    'decimal' |
    /*********************************************************
     * 'numeric'
     *
     * @description
     * Digit keypad.
     ********************************************************/
    'numeric' |
    /*********************************************************
     * 'tel'
     *
     * @description
     * Telephone keypad.
     ********************************************************/
    'tel' |
    /*********************************************************
     * 'search'
     *
     * @description
     * Keyboard suited to search.
     ********************************************************/
    'search' |
    /*********************************************************
     * 'email'
     *
     * @description
     * Keyboard suited to email addresses.
     ********************************************************/
    'email' |
    /*********************************************************
     * 'url'
     *
     * @description
     * Keyboard suited to URLs.
     ********************************************************/
    'url'

/*********************************************************
 * TTextFieldAutocapitalize
 *
 * @description
 * Value of the native `autocapitalize` attribute, passed to the input as is.
 ********************************************************/
export type TTextFieldAutocapitalize =
    /*********************************************************
     * 'off'
     *
     * @description
     * No automatic capitalization.
     ********************************************************/
    'off' |
    /*********************************************************
     * 'none'
     *
     * @description
     * No automatic capitalization.
     ********************************************************/
    'none' |
    /*********************************************************
     * 'on'
     *
     * @description
     * Capitalizes the first letter of sentences.
     ********************************************************/
    'on' |
    /*********************************************************
     * 'sentences'
     *
     * @description
     * Capitalizes the first letter of each sentence.
     ********************************************************/
    'sentences' |
    /*********************************************************
     * 'words'
     *
     * @description
     * Capitalizes the first letter of each word.
     ********************************************************/
    'words' |
    /*********************************************************
     * 'characters'
     *
     * @description
     * Capitalizes every letter.
     ********************************************************/
    'characters'

/*********************************************************
 * TTextFieldEnterKeyHint
 *
 * @description
 * Value of the native `enterkeyhint` attribute, which labels the Enter key of
 * the virtual keyboard.
 ********************************************************/
export type TTextFieldEnterKeyHint =
    /*********************************************************
     * 'enter'
     *
     * @description
     * Enter key shown as a new line.
     ********************************************************/
    'enter' |
    /*********************************************************
     * 'done'
     *
     * @description
     * Enter key shown as done.
     ********************************************************/
    'done' |
    /*********************************************************
     * 'go'
     *
     * @description
     * Enter key shown as go.
     ********************************************************/
    'go' |
    /*********************************************************
     * 'next'
     *
     * @description
     * Enter key shown as next.
     ********************************************************/
    'next' |
    /*********************************************************
     * 'previous'
     *
     * @description
     * Enter key shown as previous.
     ********************************************************/
    'previous' |
    /*********************************************************
     * 'search'
     *
     * @description
     * Enter key shown as search.
     ********************************************************/
    'search' |
    /*********************************************************
     * 'send'
     *
     * @description
     * Enter key shown as send.
     ********************************************************/
    'send'

/*********************************************************
 * TOrigamTextField
 *
 * @description
 * Instance type of `<OrigamTextField>`, for typing a template ref.
 ********************************************************/
export type TOrigamTextField = InstanceType<typeof OrigamTextField>


/*********************************************************
 * TBuiltInPattern
 *
 * @description
 * Name of a mask preset shipped with the DS.
 *
 * @remarks
 * New presets must be added to `BUILT_IN_PATTERN` and to
 * `BUILT_IN_PATTERNS`.
 ********************************************************/
export type TBuiltInPattern = typeof BUILT_IN_PATTERN[keyof typeof BUILT_IN_PATTERN]

/*********************************************************
 * TMask
 *
 * @description
 * Value of the `mask` prop: a preset name, a pattern (`#` digit, `A` letter,
 * `*` any), an options object or `null`.
 ********************************************************/
export type TMask = TBuiltInPattern |
    /*********************************************************
     * TAnyString
     *
     * @description
     * A custom pattern: # is a digit, A a letter, * any character.
     ********************************************************/
    TAnyString |
    /*********************************************************
     * IMaskOptions
     *
     * @description
     * A mask described by an options object.
     ********************************************************/
    IMaskOptions | null

/*********************************************************
 * TMaskTokenKind
 *
 * @description
 * Kind of a mask token: `digit`, `letter` and `any` consume one typed
 * character, `literal` is written as is.
 ********************************************************/
export type TMaskTokenKind = `${MASK_TOKEN_KIND}`

/*********************************************************
 * TPatternValidatorName
 *
 * @description
 * Name of a built-in validator.
 ********************************************************/
export type TPatternValidatorName = typeof PATTERN_VALIDATOR[keyof typeof PATTERN_VALIDATOR]

/*********************************************************
 * TPatternValidatorFn
 *
 * @description
 * Your own validator: receives the unmasked value and returns `true` when
 * valid.
 ********************************************************/
export type TPatternValidatorFn = (unmasked: string) => boolean

/*********************************************************
 * TPatternValidator
 *
 * @description
 * Validator of a masked value: a built-in name or a function.
 ********************************************************/
export type TPatternValidator = TPatternValidatorName |
    /*********************************************************
     * TPatternValidatorFn
     *
     * @description
     * Your own function checking the unmasked value.
     ********************************************************/
    TPatternValidatorFn
