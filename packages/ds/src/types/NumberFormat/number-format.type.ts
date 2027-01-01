import OrigamNumberFormat from '../../components/NumberFormat/OrigamNumberFormat.vue'
import { NUMBER_FORMAT_COMPACT_DISPLAY, NUMBER_FORMAT_CURRENCY_DISPLAY, NUMBER_FORMAT_FORMAT, NUMBER_FORMAT_NOTATION, NUMBER_FORMAT_SIGN_DISPLAY, NUMBER_FORMAT_UNIT_DISPLAY, NUMBER_FORMAT_USE_GROUPING } from '../../enums/NumberFormat/number-format.enum'

/*********************************************************
 * TOrigamNumberFormat
 *
 * @description
 * Instance type of `<OrigamNumberFormat>`, for typing a template ref.
 ********************************************************/
export type TOrigamNumberFormat = InstanceType<typeof OrigamNumberFormat>

/**
 * High-level format dialect understood by `<OrigamNumberFormat>` and
 * `useNumberFormat`. Each value maps to a known `Intl.NumberFormat`
 * configuration (style + notation) so callers do not have to wire the
 * raw `Intl` options themselves for the 95% case.
 *
 * - `decimal` — plain number, locale-aware grouping (default).
 * - `currency` — uses `currency` + `currencyDisplay` (style: 'currency').
 * - `percent` — multiplies by 100 and appends the locale percent glyph
 *   (style: 'percent').
 * - `unit` — pairs with `unit` + `unitDisplay` (style: 'unit').
 * - `compact` — short / long compact notation (1.2K / 1.2 million),
 *   internally sets `notation: 'compact'`.
 * - `scientific` — exponent notation (1.234E5).
 * - `engineering` — engineering-style exponent (multiples of 3).
 */
export type TNumberFormatFormat = `${NUMBER_FORMAT_FORMAT}`

/**
 * Currency-symbol rendering — forwarded to `Intl.NumberFormat`'s
 * `currencyDisplay` option.
 */
export type TNumberFormatCurrencyDisplay = `${NUMBER_FORMAT_CURRENCY_DISPLAY}`

/**
 * Unit-label rendering — forwarded to `Intl.NumberFormat`'s
 * `unitDisplay` option.
 */
export type TNumberFormatUnitDisplay = `${NUMBER_FORMAT_UNIT_DISPLAY}`

/**
 * Compact-notation rendering — forwarded to `Intl.NumberFormat`'s
 * `compactDisplay` option. Only applies when `notation === 'compact'`.
 */
export type TNumberFormatCompactDisplay = `${NUMBER_FORMAT_COMPACT_DISPLAY}`

/**
 * Raw `notation` mirror — exposed for advanced callers who set
 * `format: 'decimal'` but still want scientific / engineering output.
 */
export type TNumberFormatNotation = `${NUMBER_FORMAT_NOTATION}`

/**
 * Sign-display strategy — forwarded to `Intl.NumberFormat`'s
 * `signDisplay` option.
 */
export type TNumberFormatSignDisplay = `${NUMBER_FORMAT_SIGN_DISPLAY}`

/*********************************************************
 * TNumberFormatUseGrouping
 *
 * @description
 * Thousands-separator strategy: a boolean, `always`, `auto` or `min2`.
 *
 * @remarks
 * The boolean is the original `Intl.NumberFormat` form, the strings the
 * newer one.
 ********************************************************/
export type TNumberFormatUseGrouping =
    /*********************************************************
     * boolean
     *
     * @description
     * Turns digit grouping on or off.
     ********************************************************/
    boolean | `${NUMBER_FORMAT_USE_GROUPING}`

/*********************************************************
 * TNumberFormatLocale
 *
 * @description
 * Value of the `locale` prop: a BCP-47 tag or list of tags, passed to
 * `Intl.NumberFormat`. `'auto'` uses the page language, then the browser
 * language, then `en-US`.
 ********************************************************/
export type TNumberFormatLocale =
    /*********************************************************
     * string
     *
     * @description
     * A locale tag, such as fr-FR.
     ********************************************************/
    string |
    /*********************************************************
     * string[]
     *
     * @description
     * Locale tags in order of preference.
     ********************************************************/
    string[]
