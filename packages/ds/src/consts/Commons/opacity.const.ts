/*********************************************************
 * OPACITY_RUNG_VARS
 *
 * @description
 * CSS `var()` value of each opacity step, keyed by percent.
 *
 * @remarks
 * Whole literal strings on purpose, not prefix plus key:
 * `token-var-channels` scans `.ts` sources for the literal
 * `var(--origam-…)` text, so a concatenated name would be reported
 * dormant. The literal fallback keeps the declaration alive if
 * component CSS ships without the token sheet.
 ********************************************************/
export const OPACITY_RUNG_VARS: Readonly<Record<string, string>> = {
    '0': 'var(--origam-opacity---0, 0)',
    '12': 'var(--origam-opacity---12, 0.12)',
    '26': 'var(--origam-opacity---26, 0.26)',
    '32': 'var(--origam-opacity---32, 0.32)',
    '50': 'var(--origam-opacity---50, 0.5)',
    '60': 'var(--origam-opacity---60, 0.6)',
    '70': 'var(--origam-opacity---70, 0.7)',
    '87': 'var(--origam-opacity---87, 0.87)',
    '100': 'var(--origam-opacity---100, 1)'
}

/*********************************************************
 * OPACITY_UTILITY_CLASS_PREFIX
 *
 * @description
 * Root of the global opacity utility classes emitted by `useOpacity`
 * (`.origam--opacity-70`, ...). Declared in
 * `src/assets/css/tokens/origam-utilities.css`.
 ********************************************************/
export const OPACITY_UTILITY_CLASS_PREFIX = 'origam--opacity-'

/*********************************************************
 * OPACITY_FRACTION_CEILING
 *
 * @description
 * Boundary between the two numeric readings of `TOpacity`. A value at or
 * below it is a CSS fraction; above it, a 0..100 percentage.
 *
 * @description
 * Named rather than inlined so the one place that decides `opacity={1}`
 * means "opaque" and not "1 %" is greppable — see {@link TOpacity} for
 * why that call was made.
 ********************************************************/
export const OPACITY_FRACTION_CEILING = 1

/*********************************************************
 * OPACITY_PERCENT_SCALE
 *
 * @description
 * Divisor turning a percent-scale `opacity` into the CSS fraction it
 * denotes, for the values that name no token rung (`42` -> `0.42`).
 ********************************************************/
export const OPACITY_PERCENT_SCALE = 100
