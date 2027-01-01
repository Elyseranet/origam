/*********************************************************
 * TThemeVars
 *
 * @description
 * Map of CSS custom property names to values, with or without the leading
 * `--`.
 *
 * @remarks
 * Produced by `resolveThemeVars` and accepted by the `cssVars`
 * escape hatch; `createOrigam` normalises the keys.
 ********************************************************/
export type TThemeVars = Record<string, string | number>
