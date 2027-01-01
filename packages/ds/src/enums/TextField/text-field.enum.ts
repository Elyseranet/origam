/**
 * Built-in mask pattern keys recognised by `useMask` /
 * `resolveMaskConfig`. The value is the canonical lookup
 * key inside `BUILT_IN_PATTERNS`.
 *
 * Custom patterns are passed as raw strings; this enum
 * lists only the curated, "blessed" presets.
 */
export const BUILT_IN_PATTERN = {
    /*********************************************************
     * PHONE_FR
     *
     * @description
     * French phone number mask.
     ********************************************************/
    PHONE_FR: 'phone:fr',
    /*********************************************************
     * PHONE_US
     *
     * @description
     * US phone number mask.
     ********************************************************/
    PHONE_US: 'phone:us',
    /*********************************************************
     * PHONE_INTERNATIONAL
     *
     * @description
     * International phone number mask.
     ********************************************************/
    PHONE_INTERNATIONAL: 'phone:international',
    /*********************************************************
     * IBAN
     *
     * @description
     * IBAN mask, checked with mod-97.
     ********************************************************/
    IBAN: 'iban',
    /*********************************************************
     * SIRET
     *
     * @description
     * SIRET number mask.
     ********************************************************/
    SIRET: 'siret',
    /*********************************************************
     * CREDIT_CARD
     *
     * @description
     * Card number mask.
     ********************************************************/
    CREDIT_CARD: 'creditcard',
    /*********************************************************
     * DATE_ISO
     *
     * @description
     * ISO date mask, year first.
     ********************************************************/
    DATE_ISO: 'date:iso',
    /*********************************************************
     * DATE_FR
     *
     * @description
     * French date mask, day first.
     ********************************************************/
    DATE_FR: 'date:fr',
    /*********************************************************
     * DATE_US
     *
     * @description
     * US date mask, month first.
     ********************************************************/
    DATE_US: 'date:us',
    /*********************************************************
     * TIME
     *
     * @description
     * Time mask.
     ********************************************************/
    TIME: 'time',
    /*********************************************************
     * TIME_12H
     *
     * @description
     * 12-hour time mask.
     ********************************************************/
    TIME_12H: 'time:12h',
    /*********************************************************
     * POSTCODE_FR
     *
     * @description
     * French postcode mask.
     ********************************************************/
    POSTCODE_FR: 'postcode:fr',
    /*********************************************************
     * POSTCODE_US
     *
     * @description
     * US ZIP code mask.
     ********************************************************/
    POSTCODE_US: 'postcode:us'
} as const

/**
 * Built-in validator keys. A validator works on the
 * UNMASKED value (no separators) and asserts a semantic
 * constraint that the token-walker cannot express on its
 * own (Luhn checksum, IBAN mod-97, real-calendar dates …).
 */
export const PATTERN_VALIDATOR = {
    /*********************************************************
     * LUHN
     *
     * @description
     * Luhn checksum.
     ********************************************************/
    LUHN: 'luhn',
    /*********************************************************
     * IBAN
     *
     * @description
     * IBAN mod-97 checksum.
     ********************************************************/
    IBAN: 'iban',
    /*********************************************************
     * DATE_ISO
     *
     * @description
     * Real calendar date, year first.
     ********************************************************/
    DATE_ISO: 'date:iso',
    /*********************************************************
     * DATE_FR
     *
     * @description
     * Real calendar date, day first.
     ********************************************************/
    DATE_FR: 'date:fr',
    /*********************************************************
     * DATE_US
     *
     * @description
     * Real calendar date, month first.
     ********************************************************/
    DATE_US: 'date:us'
} as const

/*********************************************************
 * MASK_TOKEN_KIND
 *
 * @description
 * Token kinds of an input mask pattern: `digit` (`#`), `letter` (`A`) and
 * `any` (`*`) consume one typed character; `literal` is written as is.
 ********************************************************/
export enum MASK_TOKEN_KIND {
    /** `#`: consumes one digit. */
    DIGIT = 'digit',
    /** `A`: consumes one letter. */
    LETTER = 'letter',
    /** `*`: consumes any character. */
    ANY = 'any',
    /** Character written as is. */
    LITERAL = 'literal'
}

export enum TEXT_FIELD_TYPE {
    /** Single-line plain text input. */
    TEXT = 'text',
    /** Numeric input with optional stepper controls. */
    NUMBER = 'number',
    /** Email address input — browser validates basic format. */
    EMAIL = 'email',
    /** Password input — characters are masked. */
    PASSWORD = 'password',
    /** Hidden input — not rendered visually, used for form data. */
    HIDDEN = 'hidden',
    /** Search input — may display a clear button in some browsers. */
    SEARCH = 'search',
    /** Telephone number input — shows numeric keyboard on mobile. */
    TEL = 'tel',
    /** URL input — browser may validate format. */
    URL = 'url',

    // IMAGE
    /** Image submit button. */
    IMAGE = 'image',

    // RANGE
    /** Range slider input. */
    RANGE = 'range',

    // FILE
    /** File picker input. */
    FILE = 'file',

    // COLOR
    /** Colour picker input. */
    COLOR = 'color',

    // BUTTONS
    /** Form submit button. */
    SUBMIT = 'submit',
    /** Generic button (no default behaviour). */
    BUTTON = 'button',
    /** Form reset button — clears all fields to their default values. */
    RESET = 'reset',

    // CHECKBOX & RADIO
    /** Checkbox toggle input. */
    CHECKBOX = 'checkbox',
    /** Radio button input. */
    RADIO = 'radio',

    // DATE & TIME
    /** Time input (HH:MM). */
    TIME = 'time',
    /** Date-and-time input (datetime-local). */
    DATETIME = 'datetime-local',
    /** Date input (YYYY-MM-DD). */
    DATE = 'date',
    /** Month and year input. */
    MONTH = 'month',
    /** ISO week number input. */
    WEEK = 'week'
}
