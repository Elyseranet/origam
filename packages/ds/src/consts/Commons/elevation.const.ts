/*********************************************************
 * ORIGAM_SHADOW_RUNGS
 *
 * @description
 * Origam-native shadow rungs accepted as a string `elevation` prop
 * on every component that consumes the `useElevation` composable.
 * Matches the token rungs under `--origam-shadow-{rung}` in
 * `src/assets/css/tokens/origam-utilities.css`.
 *
 * @description
 * Lookup is identity (rung name == token suffix). Numeric inputs
 * still flow through `elevationToToken` separately.
 ********************************************************/
export const ORIGAM_SHADOW_RUNGS: ReadonlySet<string> = new Set([
    'none', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'
])

/*********************************************************
 * UTILITY_SHADOW_RUNGS
 *
 * @description
 * Subset of shadow rungs for which a global utility class exists in
 * `src/assets/css/tokens/origam-utilities.css` (Phase 1 manifest).
 * `2xl` and `3xl` are not emitted as utilities — they take the
 * inline-style path instead.
 *
 * @description
 * ⚠️ This comment used to say they « fall back » to that path. The word
 * was reassuring for nothing: the inline path emitted a BARE
 * `var(--origam-shadow---2xl)`, and no sheet declares that token, so the
 * repli led to an unresolvable reference rather than to a value (#813).
 * The declaration then lost at computed-value time — and since it had
 * ALREADY won the cascade, it did not cede to the component's own rule,
 * it ERASED it. See {@link SHADOW_RUNG_FALLBACK}.
 ********************************************************/
export const UTILITY_SHADOW_RUNGS: ReadonlySet<string> = new Set([
    'none', 'xs', 'sm', 'md', 'lg', 'xl'
])

/*********************************************************
 * SHADOW_RUNG_FALLBACK
 *
 * @description
 * Fallback shadow for the sizes without their own token: `2xl` and
 * `3xl` look like `xl`.
 *
 * @remarks
 * No sheet declares `2xl` / `3xl`, and an unresolvable `var()` does not just
 * fail to paint, it destroys the shadow the component already had. The
 * fallback must be a real shadow (`none` computes the same as the bug), and
 * a `var()` of `xl` rather than a literal so it cannot drift; it goes inert
 * once the tokens exist. Adding real rungs is a design decision.
 ********************************************************/
export const SHADOW_RUNG_FALLBACK: Readonly<Record<string, string>> = {
    /*********************************************************
     * '2xl'
     *
     * @description
     * Shadow used for 2xl when no 2xl token exists: xl.
     ********************************************************/
    '2xl': 'var(--origam-shadow---xl)',
    /*********************************************************
     * '3xl'
     *
     * @description
     * Shadow used for 3xl when no 3xl token exists: xl.
     ********************************************************/
    '3xl': 'var(--origam-shadow---xl)'
}

/*********************************************************
 * MATERIAL_ELEVATION_LADDER
 *
 * @description
 * Maps a numeric elevation from 0 to 24 to a shadow size.
 *
 * @remarks
 * The first entry whose `maxLevel` is >= the level wins; above the last one,
 * `MATERIAL_ELEVATION_TOP_RUNG`. Tuned against the usage in Card, Badge and
 * Chip.
 ********************************************************/
export const MATERIAL_ELEVATION_LADDER: ReadonlyArray<{ maxLevel: number, rung: string }> = [
    /*********************************************************
     * {maxLevel: 0, rung: 'none'}
     *
     * @description
     * Elevation level 0 maps to no shadow.
     ********************************************************/
    {maxLevel: 0, rung: 'none'},
    /*********************************************************
     * {maxLevel: 1, rung: 'xs'}
     *
     * @description
     * Elevation level 1 maps to the xs shadow.
     ********************************************************/
    {maxLevel: 1, rung: 'xs'},
    /*********************************************************
     * {maxLevel: 3, rung: 'sm'}
     *
     * @description
     * Elevation levels up to 3 map to the sm shadow.
     ********************************************************/
    {maxLevel: 3, rung: 'sm'},
    /*********************************************************
     * {maxLevel: 8, rung: 'md'}
     *
     * @description
     * Elevation levels up to 8 map to the md shadow.
     ********************************************************/
    {maxLevel: 8, rung: 'md'},
    /*********************************************************
     * {maxLevel: 16, rung: 'lg'}
     *
     * @description
     * Elevation levels up to 16 map to the lg shadow.
     ********************************************************/
    {maxLevel: 16, rung: 'lg'}
]

/*********************************************************
 * MATERIAL_ELEVATION_TOP_RUNG
 *
 * @description
 * Rung used for any level above the last `MATERIAL_ELEVATION_LADDER` bucket.
 ********************************************************/
export const MATERIAL_ELEVATION_TOP_RUNG = 'xl'

/*********************************************************
 * ELEVATION_LEGACY_BG_COLOR
 *
 * @description
 * Default of the deprecated `bgColor` parameter of `useElevation`;
 * any other value triggers a deprecation warning.
 ********************************************************/
export const ELEVATION_LEGACY_BG_COLOR = 'rgb(0,0,0)'

/*********************************************************
 * ELEVATED_CLASS_SUFFIX
 *
 * @description
 * BEM modifier appended to the component name when an elevation is set.
 ********************************************************/
export const ELEVATED_CLASS_SUFFIX = '--elevated'

/*********************************************************
 * SHADOW_UTILITY_CLASS_PREFIX
 *
 * @description
 * Root of the global shadow utility classes emitted by `useElevation`
 * (`.origam--shadow-md`, …). Declared in
 * `src/assets/css/tokens/origam-utilities.css`.
 ********************************************************/
export const SHADOW_UTILITY_CLASS_PREFIX = 'origam--shadow-'

/*********************************************************
 * SHADOW_TOKEN_PREFIX
 *
 * @description
 * Root of the shadow design tokens (`--origam-shadow---md`, …) read by
 * the inline-style path of `useElevation`.
 ********************************************************/
export const SHADOW_TOKEN_PREFIX = '--origam-shadow---'

/*********************************************************
 * ELEVATION_BG_COLOR_DEPRECATION_WARNING
 *
 * @description
 * Emitted once when a consumer still passes the deprecated `bgColor`
 * parameter to `useElevation`.
 ********************************************************/
export const ELEVATION_BG_COLOR_DEPRECATION_WARNING =
    '[origam] useElevation: the `bgColor` parameter is deprecated and ignored. '
    + 'Shadows now resolve from the design tokens (`--origam-shadow-*`) and switch with the active theme. '
    + 'The parameter will be removed in v3.0.0.'

/*********************************************************
 * CUSTOM_BOX_SHADOW_REGEX
 *
 * @description
 * Detects a free-form `box-shadow` value, such as `0 4px 12px
 * rgba(0,0,0,.24)` or a `var()` reference.
 *
 * @remarks
 * Deliberately permissive, not a grammar validator: it only looks for a CSS
 * function, a hex colour, a length with unit or `inset`. Anything else is
 * silently dropped.
 ********************************************************/
export const CUSTOM_BOX_SHADOW_REGEX = /(?:var|calc|clamp|min|max|env|rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color-mix)\(|#[0-9a-f]{3,8}\b|[\d.]+(?:px|pt|pc|in|cm|mm|q|em|rem|ex|ch|cap|ic|lh|rlh|vw|vh|vi|vb|vmin|vmax|%)|\binset\b/i
