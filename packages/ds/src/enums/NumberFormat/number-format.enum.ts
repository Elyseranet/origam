/**
 * High-level format dialect understood by `<OrigamNumberFormat>` and
 * `useNumberFormat`. Each value maps to a known `Intl.NumberFormat`
 * configuration (style + notation) so callers do not have to wire the
 * raw `Intl` options themselves for the 95% case.
 */
export enum NUMBER_FORMAT_FORMAT {
    /*********************************************************
     * DECIMAL
     *
     * @description
     * Plain number.
     ********************************************************/
    DECIMAL = 'decimal',
    /*********************************************************
     * CURRENCY
     *
     * @description
     * Amount with a currency.
     ********************************************************/
    CURRENCY = 'currency',
    /*********************************************************
     * PERCENT
     *
     * @description
     * Percentage.
     ********************************************************/
    PERCENT = 'percent',
    /*********************************************************
     * UNIT
     *
     * @description
     * Number with a unit.
     ********************************************************/
    UNIT = 'unit',
    /*********************************************************
     * COMPACT
     *
     * @description
     * Compact notation, such as 1.2K.
     ********************************************************/
    COMPACT = 'compact',
    /*********************************************************
     * SCIENTIFIC
     *
     * @description
     * Scientific notation.
     ********************************************************/
    SCIENTIFIC = 'scientific',
    /*********************************************************
     * ENGINEERING
     *
     * @description
     * Engineering notation.
     ********************************************************/
    ENGINEERING = 'engineering'
}

/**
 * Currency-symbol rendering — forwarded to `Intl.NumberFormat`'s
 * `currencyDisplay` option.
 */
export enum NUMBER_FORMAT_CURRENCY_DISPLAY {
    /*********************************************************
     * SYMBOL
     *
     * @description
     * Localised symbol, such as €.
     ********************************************************/
    SYMBOL = 'symbol',
    /*********************************************************
     * NARROW_SYMBOL
     *
     * @description
     * Narrow symbol, such as $ instead of US$.
     ********************************************************/
    NARROW_SYMBOL = 'narrowSymbol',
    /*********************************************************
     * CODE
     *
     * @description
     * ISO currency code.
     ********************************************************/
    CODE = 'code',
    /*********************************************************
     * NAME
     *
     * @description
     * Currency name.
     ********************************************************/
    NAME = 'name'
}

/**
 * Unit-label rendering — forwarded to `Intl.NumberFormat`'s
 * `unitDisplay` option.
 *
 * Kept distinct from {@link NUMBER_FORMAT_COMPACT_DISPLAY} even though
 * the two currently overlap on `short` / `long`: ECMA-402 defines them
 * as separate option domains, and only this one carries `narrow`.
 */
export enum NUMBER_FORMAT_UNIT_DISPLAY {
    /*********************************************************
     * SHORT
     *
     * @description
     * Short unit, such as 16 l.
     ********************************************************/
    SHORT = 'short',
    /*********************************************************
     * LONG
     *
     * @description
     * Full unit, such as 16 litres.
     ********************************************************/
    LONG = 'long',
    /*********************************************************
     * NARROW
     *
     * @description
     * Narrowest unit, such as 16l.
     ********************************************************/
    NARROW = 'narrow'
}

/**
 * Compact-notation rendering — forwarded to `Intl.NumberFormat`'s
 * `compactDisplay` option. Only applies when `notation === 'compact'`.
 */
export enum NUMBER_FORMAT_COMPACT_DISPLAY {
    /*********************************************************
     * SHORT
     *
     * @description
     * Short suffix, such as 1.2K.
     ********************************************************/
    SHORT = 'short',
    /*********************************************************
     * LONG
     *
     * @description
     * Full word, such as 1.2 thousand.
     ********************************************************/
    LONG = 'long'
}

/**
 * Raw `notation` mirror — exposed for advanced callers who set
 * `format: 'decimal'` but still want scientific / engineering output.
 */
export enum NUMBER_FORMAT_NOTATION {
    /*********************************************************
     * STANDARD
     *
     * @description
     * Plain notation.
     ********************************************************/
    STANDARD = 'standard',
    /*********************************************************
     * COMPACT
     *
     * @description
     * Compact notation.
     ********************************************************/
    COMPACT = 'compact',
    /*********************************************************
     * SCIENTIFIC
     *
     * @description
     * Scientific notation.
     ********************************************************/
    SCIENTIFIC = 'scientific',
    /*********************************************************
     * ENGINEERING
     *
     * @description
     * Engineering notation.
     ********************************************************/
    ENGINEERING = 'engineering'
}

/**
 * Sign-display strategy — forwarded to `Intl.NumberFormat`'s
 * `signDisplay` option.
 */
export enum NUMBER_FORMAT_SIGN_DISPLAY {
    /*********************************************************
     * AUTO
     *
     * @description
     * Sign on negative numbers only.
     ********************************************************/
    AUTO = 'auto',
    /*********************************************************
     * ALWAYS
     *
     * @description
     * Sign on every number.
     ********************************************************/
    ALWAYS = 'always',
    /*********************************************************
     * EXCEPT_ZERO
     *
     * @description
     * Sign on every number but zero.
     ********************************************************/
    EXCEPT_ZERO = 'except-zero',
    /*********************************************************
     * NEGATIVE
     *
     * @description
     * Sign on negative numbers, without negative zero.
     ********************************************************/
    NEGATIVE = 'negative',
    /*********************************************************
     * NEVER
     *
     * @description
     * Never a sign.
     ********************************************************/
    NEVER = 'never'
}

/*********************************************************
 * NUMBER_FORMAT_USE_GROUPING
 *
 * @description
 * Thousands-separator strategy of `Intl.NumberFormat`: always, auto or only
 * from two leading digits (`min2`).
 *
 * @remarks
 * `TNumberFormatUseGrouping` also accepts a `boolean`, for the
 * original `Intl.NumberFormat` API.
 ********************************************************/
export enum NUMBER_FORMAT_USE_GROUPING {
    /*********************************************************
     * ALWAYS
     *
     * @description
     * Always groups thousands.
     ********************************************************/
    ALWAYS = 'always',
    /*********************************************************
     * AUTO
     *
     * @description
     * The locale decides.
     ********************************************************/
    AUTO = 'auto',
    /*********************************************************
     * MIN_2
     *
     * @description
     * Groups when the leading group has at least two digits.
     ********************************************************/
    MIN_2 = 'min2'
}
