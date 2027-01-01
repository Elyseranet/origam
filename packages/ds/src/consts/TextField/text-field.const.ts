import type { IMaskOptions } from '../../interfaces/Commons/mask.interface'
import { BUILT_IN_PATTERN, PATTERN_VALIDATOR, TEXT_FIELD_TYPE } from '../../enums/TextField/text-field.enum'
import type { TBuiltInPattern, TTextFieldType } from '../../types/TextField/text-field.type'


export const ACTIVE_TEXT_FIELD_TYPE: Partial<Array<TTextFieldType>> = [
    TEXT_FIELD_TYPE.COLOR,
    TEXT_FIELD_TYPE.FILE,
    TEXT_FIELD_TYPE.TIME,
    TEXT_FIELD_TYPE.DATE,
    TEXT_FIELD_TYPE.DATETIME,
    TEXT_FIELD_TYPE.WEEK,
    TEXT_FIELD_TYPE.MONTH
]

export const INPUT_TEXT_FIELD_TYPE: Partial<Array<TTextFieldType>> = [
    TEXT_FIELD_TYPE.TEXT,
    TEXT_FIELD_TYPE.SEARCH,
    TEXT_FIELD_TYPE.PASSWORD,
    TEXT_FIELD_TYPE.TEL,
    TEXT_FIELD_TYPE.URL
]


/**
 * Curated mask presets — name → `{ pattern, validator }`.
 *
 * Naming convention: lowercase identifiers (`phone:fr`,
 * `creditcard`, `date:iso`), matching the public string
 * literals exposed via `TBuiltInPattern`.
 *
 * IBAN accepts up to 34 alphanumeric characters, checked with mod-97.
 *
 * The `pattern` strings use the token-walker syntax:
 *   `#` digit · `A` letter · `*` any · everything else
 *   is a literal copied verbatim.
 */
export const BUILT_IN_PATTERNS: Record<TBuiltInPattern, IMaskOptions> = {
    /*********************************************************
     * [BUILT_IN_PATTERN.PHONE_FR]
     *
     * @description
     * French phone number mask: five pairs of digits.
     ********************************************************/
    [BUILT_IN_PATTERN.PHONE_FR]: {
        pattern: '## ## ## ## ##',
        validator: null
    },
    /*********************************************************
     * [BUILT_IN_PATTERN.PHONE_US]
     *
     * @description
     * US phone number mask: (###) ###-####.
     ********************************************************/
    [BUILT_IN_PATTERN.PHONE_US]: {
        pattern: '(###) ###-####',
        validator: null
    },
    /*********************************************************
     * [BUILT_IN_PATTERN.PHONE_INTERNATIONAL]
     *
     * @description
     * International phone number mask: a plus sign followed by digit pairs.
     ********************************************************/
    [BUILT_IN_PATTERN.PHONE_INTERNATIONAL]: {
        pattern: '+## ## ## ## ## ##',
        validator: null
    },
    /*********************************************************
     * [BUILT_IN_PATTERN.IBAN]
     *
     * @description
     * IBAN mask in blocks of four, checked with the IBAN validator.
     ********************************************************/
    [BUILT_IN_PATTERN.IBAN]: {
        // IBAN max length is 34, FR is 27, EN is 22.
        // Pattern accepts up to 34 alphanumeric chars in
        // 4-char blocks. The `validator` enforces the
        // mod-97 checksum on the unmasked value.
        pattern: '**** **** **** **** **** **** ****  **',
        validator: PATTERN_VALIDATOR.IBAN
    },
    /*********************************************************
     * [BUILT_IN_PATTERN.SIRET]
     *
     * @description
     * French SIRET number mask: 14 digits.
     ********************************************************/
    [BUILT_IN_PATTERN.SIRET]: {
        pattern: '### ### ### #####',
        validator: null
    },
    /*********************************************************
     * [BUILT_IN_PATTERN.CREDIT_CARD]
     *
     * @description
     * Card number mask: four groups of four digits, checked with the Luhn algorithm.
     ********************************************************/
    [BUILT_IN_PATTERN.CREDIT_CARD]: {
        pattern: '#### #### #### ####',
        validator: PATTERN_VALIDATOR.LUHN
    },
    /*********************************************************
     * [BUILT_IN_PATTERN.DATE_ISO]
     *
     * @description
     * ISO date mask (YYYY-MM-DD) with date validation.
     ********************************************************/
    [BUILT_IN_PATTERN.DATE_ISO]: {
        pattern: '####-##-##',
        validator: PATTERN_VALIDATOR.DATE_ISO
    },
    /*********************************************************
     * [BUILT_IN_PATTERN.DATE_FR]
     *
     * @description
     * French date mask (DD/MM/YYYY) with date validation.
     ********************************************************/
    [BUILT_IN_PATTERN.DATE_FR]: {
        pattern: '##/##/####',
        validator: PATTERN_VALIDATOR.DATE_FR
    },
    /*********************************************************
     * [BUILT_IN_PATTERN.DATE_US]
     *
     * @description
     * US date mask (MM/DD/YYYY) with date validation.
     ********************************************************/
    [BUILT_IN_PATTERN.DATE_US]: {
        pattern: '##/##/####',
        validator: PATTERN_VALIDATOR.DATE_US
    },
    /*********************************************************
     * [BUILT_IN_PATTERN.TIME]
     *
     * @description
     * Time mask: hours and minutes.
     ********************************************************/
    [BUILT_IN_PATTERN.TIME]: {
        pattern: '##:##',
        validator: null
    },
    /*********************************************************
     * [BUILT_IN_PATTERN.TIME_12H]
     *
     * @description
     * 12-hour time mask with two letters for AM or PM.
     ********************************************************/
    [BUILT_IN_PATTERN.TIME_12H]: {
        pattern: '##:## AA',
        validator: null
    },
    /*********************************************************
     * [BUILT_IN_PATTERN.POSTCODE_FR]
     *
     * @description
     * French postcode mask: five digits.
     ********************************************************/
    [BUILT_IN_PATTERN.POSTCODE_FR]: {
        pattern: '#####',
        validator: null
    },
    /*********************************************************
     * [BUILT_IN_PATTERN.POSTCODE_US]
     *
     * @description
     * US ZIP code mask: five digits.
     ********************************************************/
    [BUILT_IN_PATTERN.POSTCODE_US]: {
        pattern: '#####',
        validator: null
    }
}

/**
 * Set of registered preset keys — used by
 * `resolveMaskConfig` to discriminate string-key vs raw
 * pattern.
 */
export const BUILT_IN_PATTERN_KEYS = new Set<string>(Object.keys(BUILT_IN_PATTERNS))
