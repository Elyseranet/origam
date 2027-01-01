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
export type TTextFieldInputMode = 'none' | 'text' | 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url'

/*********************************************************
 * TTextFieldAutocapitalize
 *
 * @description
 * Value of the native `autocapitalize` attribute, passed to the input as is.
 ********************************************************/
export type TTextFieldAutocapitalize = 'off' | 'none' | 'on' | 'sentences' | 'words' | 'characters'

/*********************************************************
 * TTextFieldEnterKeyHint
 *
 * @description
 * Value of the native `enterkeyhint` attribute, which labels the Enter key of
 * the virtual keyboard.
 ********************************************************/
export type TTextFieldEnterKeyHint = 'enter' | 'done' | 'go' | 'next' | 'previous' | 'search' | 'send'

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
export type TMask = TBuiltInPattern | TAnyString | IMaskOptions | null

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
export type TPatternValidator = TPatternValidatorName | TPatternValidatorFn
