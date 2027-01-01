import { CUSTOM_BOX_SHADOW_REGEX } from '../../consts/Commons/elevation.const'
import type { TColor, THSLA } from '../../types/Commons/color.type'
import { HSVtoHSL, isParsableColor, parseColor, RGBtoHSV } from './color.util'
import { convertToUnit, normalize, roundTo } from './commons.util'

/*********************************************************
 * isCustomBoxShadow
 *
 * @description
 * Whether a string is a free-form `box-shadow` value rather than a
 * shadow size.
 *
 * @param value Value to test.
 * @returns `true` for a free-form shadow.
 *
 * @remarks
 * Signal-based detection, not a grammar parser, like `isCustomBorderRadius`.
 ********************************************************/
export function isCustomBoxShadow (value: string): boolean {
    return CUSTOM_BOX_SHADOW_REGEX.test(value.trim())
}

/**
 * @deprecated Since v0.4 — replaced by the `--origam-shadow-{xs|sm|md|lg|xl}`
 *   design tokens generated from `tokens/primitive.json`. The new
 *   `useElevation` composable emits `box-shadow: var(--origam-shadow-…)`
 *   directly, which lets the theme system control shadow appearance per
 *   light / dark / brand-x variant.
 *
 *   Will be removed in v3.0.0. Migrate by:
 *     - removing any direct `formatElevationStyle(level, bgColor)` call,
 *     - or by switching to `@include ds-elevation('md')` from the SCSS
 *       helpers shipped in `src/assets/scss/_helpers.scss`.
 *
 *   Kept as-is for the duration of the migration window so consumers who
 *   imported it directly do not break at upgrade time.
 */
export function formatElevationStyle (elevation: number = 0, bgColor?: TColor) {
    const blurRadius = roundTo(normalize(elevation * .04, 0, 1, 0, 16), 1);
    const offsetX = roundTo(normalize(elevation * .04, 0, 1, 0, 8), 1);
    const offsetY = roundTo(normalize(elevation * .04, 0, 1, 0, 16), 1);
    const opacity = roundTo(normalize(elevation * .04, 0, 1, 0.5, 0.25), 2);
    let color: THSLA = {h: 0, s: 0, l: 0}

    if (typeof bgColor === 'string' && isParsableColor(bgColor)) {
        color = HSVtoHSL(RGBtoHSV(parseColor(bgColor)))
    }

    return `box-shadow: ${convertToUnit(offsetX)} ${convertToUnit(offsetY)} ${convertToUnit(blurRadius)} hsl(${convertToUnit(color.h, 'deg')} ${convertToUnit(color.s * 100, '%')} ${convertToUnit(color.l * 100, '%')} / ${opacity.toFixed(2)})`
}
