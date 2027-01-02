/**
 * High-level format dialect understood by `<OrigamNumberFormat>` and
 * `useNumberFormat`. Each value maps to a known `Intl.NumberFormat`
 * configuration (style + notation) so callers do not have to wire the
 * raw `Intl` options themselves for the 95% case.
 */
export enum NUMBER_FORMAT_FORMAT {
    /** Plain number. */
    DECIMAL = 'decimal',
    /** Amount with a currency. */
    CURRENCY = 'currency',
    /** Percentage. */
    PERCENT = 'percent',
    /** Number with a unit. */
    UNIT = 'unit',
    /** Compact notation, such as 1.2K. */
    COMPACT = 'compact',
    /** Scientific notation. */
    SCIENTIFIC = 'scientific',
    /** Engineering notation. */
    ENGINEERING = 'engineering'
}

/**
 * Currency-symbol rendering — forwarded to `Intl.NumberFormat`'s
 * `currencyDisplay` option.
 */
export enum NUMBER_FORMAT_CURRENCY_DISPLAY {
    /** Localised symbol, such as €. */
    SYMBOL = 'symbol',
    /** Narrow symbol, such as $ instead of US$. */
    NARROW_SYMBOL = 'narrowSymbol',
    /** ISO currency code. */
    CODE = 'code',
    /** Currency name. */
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
    /** Short unit, such as 16 l. */
    SHORT = 'short',
    /** Full unit, such as 16 litres. */
    LONG = 'long',
    /** Narrowest unit, such as 16l. */
    NARROW = 'narrow'
}

/**
 * Compact-notation rendering — forwarded to `Intl.NumberFormat`'s
 * `compactDisplay` option. Only applies when `notation === 'compact'`.
 */
export enum NUMBER_FORMAT_COMPACT_DISPLAY {
    /** Short suffix, such as 1.2K. */
    SHORT = 'short',
    /** Full word, such as 1.2 thousand. */
    LONG = 'long'
}

/**
 * Raw `notation` mirror — exposed for advanced callers who set
 * `format: 'decimal'` but still want scientific / engineering output.
 */
export enum NUMBER_FORMAT_NOTATION {
    /** Plain notation. */
    STANDARD = 'standard',
    /** Compact notation. */
    COMPACT = 'compact',
    /** Scientific notation. */
    SCIENTIFIC = 'scientific',
    /** Engineering notation. */
    ENGINEERING = 'engineering'
}

/**
 * Sign-display strategy — forwarded to `Intl.NumberFormat`'s
 * `signDisplay` option.
 */
export enum NUMBER_FORMAT_SIGN_DISPLAY {
    /** Sign on negative numbers only. */
    AUTO = 'auto',
    /** Sign on every number. */
    ALWAYS = 'always',
    /** Sign on every number but zero. */
    EXCEPT_ZERO = 'except-zero',
    /** Sign on negative numbers, without negative zero. */
    NEGATIVE = 'negative',
    /** Never a sign. */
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
    /** Always groups thousands. */
    ALWAYS = 'always',
    /** The locale decides. */
    AUTO = 'auto',
    /** Groups when the leading group has at least two digits. */
    MIN_2 = 'min2'
}
