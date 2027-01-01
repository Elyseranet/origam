/*********************************************************
 * BACKDROP_BLUR_RUNG_VARS
 *
 * @description
 * CSS `var()` value of each backdrop blur size, from `xs` to `xl`.
 *
 * @remarks
 * Whole literal strings on purpose: `token-var-channels` greps `.ts`
 * sources for the literal `var(--origam-…)` text, so a concatenated
 * name would read as dormant. The sizes follow the blur values used
 * in the codebase rather than a doubling scale, hence `sm` is `6px`.
 ********************************************************/
export const BACKDROP_BLUR_RUNG_VARS: Readonly<Record<string, string>> = {
    xs: 'var(--origam-blur---xs, 4px)',
    sm: 'var(--origam-blur---sm, 6px)',
    md: 'var(--origam-blur---md, 8px)',
    lg: 'var(--origam-blur---lg, 16px)',
    xl: 'var(--origam-blur---xl, 24px)'
}

/*********************************************************
 * BACKDROP_BLUR_DEFAULT_RUNG
 *
 * @description
 * Blur size used when `backdropBlur` is `true`.
 *
 * @remarks
 * `md` is `8px`, the value the `ghost` rule of `OrigamBtn` paints.
 ********************************************************/
export const BACKDROP_BLUR_DEFAULT_RUNG = 'md'

/*********************************************************
 * BACKDROP_UTILITY_CLASS_PREFIX
 *
 * @description
 * Prefix of the utility classes that apply a backdrop blur, such as
 * `origam--backdrop-blur-md`.
 ********************************************************/
export const BACKDROP_UTILITY_CLASS_PREFIX = 'origam--backdrop-blur-'
