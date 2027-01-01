import { PREDEFINED_ROUNDED } from '../../consts/Commons/rounded.const'
import { NAMED_RADIUS_TOKEN, SPACING_SCALE_STEPS, UTILITY_RADIUS_FALLBACK } from '../../consts/Commons/spacing.const'

import type { TRounded } from '../../types/Commons/rounded.type'

import { convertToUnit } from './commons.util'

/**
 * Bare integer written as a string (`"4"`) — the opt-in form for the
 * design-system spacing ladder. Anchored, digits only: `"4px"` is NOT a
 * scale step (it is already a CSS length and passes through verbatim).
 */
const SCALE_STEP_REGEX = /^\d+$/

/*********************************************************
 * resolveSpacingValue
 *
 * @description
 * Resolves one spacing value to CSS: a number is pixels, a scale
 * step such as `"4"` is a token, other strings are kept. Returns
 * `null` for booleans, empty and unknown steps.
 *
 * @param value Spacing step, number or CSS value.
 * @returns The CSS value, or `null`.
 *
 * @remarks
 * Same vocabulary as the `padding` / `margin` shorthands. A bare integer
 * outside the scale (`"7"`) emits nothing rather than an undeclared `var()`,
 * as the shorthand does. `true` is a no-op: on the shorthand it selects the
 * legacy `--padded` / `--marged` class, which has no per-side equivalent and
 * no rule to borrow a default from.
 ********************************************************/
export function resolveSpacingValue (value: boolean | number | string | null | undefined): string | null {
    if (value == null || typeof value === 'boolean') return null

    if (typeof value === 'number') return convertToUnit(value) ?? null

    const trimmed = value.trim()

    if (trimmed === '') return null

    if (SCALE_STEP_REGEX.test(trimmed)) {
        return SPACING_SCALE_STEPS.includes(trimmed) ? `var(--origam-space---${trimmed})` : null
    }

    return trimmed
}

/*********************************************************
 * resolveRoundedCornerValue
 *
 * @description
 * Resolves one corner radius value to CSS, accepting the same values
 * as `rounded`. Returns `null` for booleans and shaped variants.
 *
 * @param value Radius size, number or CSS value.
 * @returns The CSS value, or `null`.
 *
 * @remarks
 * Resolved through the same tables as the `rounded` shorthand so they cannot
 * drift. `shaped` / `shaped-invert` are corner-asymmetric and belong to
 * component SCSS. `true` selects the legacy `--rounded` class on the
 * shorthand, which has no per-corner counterpart.
 ********************************************************/
export function resolveRoundedCornerValue (value: boolean | number | string | null | undefined): string | null {
    if (value == null || typeof value === 'boolean') return null

    if (typeof value === 'number') return convertToUnit(value) ?? null

    const trimmed = value.trim()

    if (trimmed === '') return null

    if (UTILITY_RADIUS_FALLBACK[trimmed]) {
        return `var(--origam-radius---${trimmed}, ${UTILITY_RADIUS_FALLBACK[trimmed]})`
    }

    // `none` maps to the literal `0` fallback above only when the token is
    // absent; the lookup returns '0' which is falsy-safe here because it is
    // a non-empty string. Named variants come next.
    if (PREDEFINED_ROUNDED.includes(trimmed as TRounded)) {
        return NAMED_RADIUS_TOKEN[trimmed] ?? null
    }

    return trimmed
}
