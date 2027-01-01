import { computed, isRef, Ref } from 'vue'

import { BORDER_RADIUS_REGEX, PREDEFINED_ROUNDED } from '../../consts/Commons/rounded.const'
import { NAMED_RADIUS_TOKEN, ROUNDED_CORNER_MAP, ROUNDED_LOGICAL_CORNER_MAP, UTILITY_RADIUS_FALLBACK } from '../../consts/Commons/spacing.const'

import type { IRoundedProps } from '../../interfaces/Commons/rounded.interface'

import type { TRounded } from '../../types/Commons/rounded.type'

import { convertToUnit } from '../../utils/Commons/commons.util'
import { getCurrentInstanceName } from '../../utils/Commons/getCurrentInstance.util'
import { warnUnsupportedProp } from '../../utils/Commons/color.util'
import { formatRoundedStylesVar, isCustomBorderRadius } from '../../utils/Commons/rounded.util'
import { resolveRoundedCornerValue } from '../../utils/Commons/spacing.util'
import type { TAnyString } from '../../types/Commons/commons.type'

/*********************************************************
 * isUtilityRounded
 *
 * @description
 * Whether the value is a rung that has a global utility class. The list is
 * read off `UTILITY_RADIUS_FALLBACK`, so the two cannot drift.
 *
 * @description
 * ⛔ The lookup is done at call time, never hoisted into a module-level `new
 * Set(Object.keys(...))`. Under the circular imports of the barrel,
 * `UTILITY_RADIUS_FALLBACK` is still `undefined` while this module loads, and
 * the whole `composables/index.ts` crashes.
 *
 * @description
 * The legacy `PREDEFINED_ROUNDED` names (`x-small`, `default`…) are not in
 * this list: they keep their component class and have no utility.
 ********************************************************/
function isUtilityRounded (value: unknown): value is string {
    return typeof value === 'string' && Object.hasOwn(UTILITY_RADIUS_FALLBACK, value)
}

/*********************************************************
 * useRounded
 *
 * @description
 * Resolve the consumer's `rounded` prop into either a class (named variant
 * or legacy boolean) or an inline `border-radius` declaration (free-form
 * CSS value), then layer the per-corner overrides on top.
 *
 * Precedence rule — SPECIFIC beats GLOBAL, enforced by PUSH ORDER onto the
 * `styles` array (later declarations win within the same inline `style`
 * attribute — this holds even across logical vs physical corner syntax for
 * the same corner). Mirrors `useBorder` / `usePadding` / `useMargin`:
 *
 *   1. global `rounded` (utility rung, named variant, legacy boolean, or
 *      free-form 1/4-value CSS)
 *   2. LOGICAL per-corner `roundedStartStart` / `roundedStartEnd` /
 *      `roundedEndStart` / `roundedEndEnd` (issue #1013)
 *   3. PHYSICAL per-corner `roundedTopLeft` / `roundedTopRight` /
 *      `roundedBottomLeft` / `roundedBottomRight`
 *
 * So `roundedTopLeft="0px"` beats `rounded="lg"` for the top-left corner
 * only; the other three keep the `lg` rung.
 *
 * ⚠️ RUNGS 2 AND 3 ARE EQUALLY SPECIFIC — `roundedStartStart` and
 * `roundedTopLeft` are the same corner under LTR horizontal-tb, so push
 * order alone decides and the physical one is last. Same decision, same
 * reasoning as `usePadding`'s rungs 3/4, which carries the full rationale;
 * it also matches what `ROUNDED_CORNER_MAP`'s own header already said
 * about the physical corners beating the shorthand's logical output.
 *
 * ⚠️ The logical corner names read `{block}-{inline}`: `startEnd` is
 * block-start inline-end — top-RIGHT in LTR. They are NOT the physical
 * clockwise order, and the two halves are not interchangeable.
 *
 * Per-corner values that are not a rung pass verbatim (#1022), so
 * `roundedTopLeft="0"` and `"10px 4px"` work like on `padding*`.
 *
 * ⚠️ The per-corner props are only reachable through the PROPS-OBJECT
 * overload. The `Ref` overload carries a single scalar — the `rounded`
 * shorthand — by construction, so a caller that needs the corners must
 * pass an object (see `useStateEffect`, which builds a `reactive` getter
 * bag for exactly this reason).
 *
 * Behaviour matrix for the shorthand:
 *
 * | `rounded` value           | output                                      |
 * |---------------------------|---------------------------------------------|
 * | unset / `false` / `null`  | nothing — component default radius wins      |
 * | `'small'`, `'large'`, …   | class `${name}--rounded-${value}` + token    |
 * | `true` or `''`            | class `${name}--rounded` (legacy)            |
 * | `4` (number)              | inline `border-radius: 4px`                  |
 * | `'4px'`                   | inline `border-radius: 4px`                  |
 * | `'4px 0 4px 0'`           | inline 4-corner radii                        |
 *
 * Free-form strings are parsed by `BORDER_RADIUS_REGEX`. Anything that
 * doesn't match (and isn't a `var()`/`calc()`) is silently dropped (shorthand only).
 * Accepted per-corner value forms are documented on
 * `resolveRoundedCornerValue`.
 ********************************************************/
export function useRounded (
    props: IRoundedProps | Ref<boolean | number | string | TRounded | null | undefined>,
    name = getCurrentInstanceName()
) {
    const roundedClasses = computed(() => {
        const rounded = isRef(props) ? props.value : props.rounded
        const classes: Array<string> = []

        if (!rounded && rounded !== '') return classes

        /*********************************************************
         * Utility rung
         *
         * @description
         * `xs` to `xl`, `none` and `full` take the `.origam--rounded-*` class.
         ********************************************************/
        if (isUtilityRounded(rounded)) {
            classes.push(`origam--rounded-${rounded}`)
            return classes
        }

        /*********************************************************
         * Legacy named variant
         *
         * @description
         * Emits a component class, so its SCSS can pick the right
         * `--origam-{cmp}---border-radius` token.
         ********************************************************/
        if (typeof rounded === 'string' && PREDEFINED_ROUNDED.includes(rounded as TRounded)) {
            classes.push(`${name}--rounded-${rounded}`)
            return classes
        }

        /*********************************************************
         * Boolean or empty string
         *
         * @description
         * `<origam-btn rounded>` means the default radius; its utility class
         * is `md`.
         ********************************************************/
        if (rounded === true || (typeof rounded === 'string' && rounded === '')) {
            classes.push(`${name}--rounded`)
            classes.push('origam--rounded-md')
        }

        return classes
    })

    /*********************************************************
     * shorthandStyles
     *
     * @description
     * Rung 1: the `rounded` shorthand as inline declarations.
     *
     * @description
     * ⛔ Kept in its own function so that its early returns cannot skip the
     * corner rung below.
     ********************************************************/
    const shorthandStyles = (rounded: boolean | number | TAnyString | TRounded | null | undefined): Array<string> => {
        const styles: Array<string> = []

        if (rounded == null || rounded === false) return styles

        /*********************************************************
         * Inline copy of a utility rung
         *
         * @description
         * ⛔ Do not delete it as a duplicate of the class. The utility is
         * (0,1,0): it loses to a scoped rule of the component (0,2,0) and ties
         * with a default rule (0,1,0), where the injection order decides
         * (#2025). Only the inline declaration wins everywhere.
         ********************************************************/
        if (isUtilityRounded(rounded)) {
            styles.push(`border-radius: var(--origam-radius---${rounded}, ${UTILITY_RADIUS_FALLBACK[rounded]})`)
            return styles
        }

        /*********************************************************
         * Legacy named variants
         *
         * @description
         * Same cascade issue, so the matching radius token is emitted inline.
         * `shaped` and `shaped-invert` are asymmetric and stay in the SCSS of
         * each component.
         ********************************************************/
        if (typeof rounded === 'string'
            && PREDEFINED_ROUNDED.includes(rounded as TRounded)
            && rounded !== 'shaped'
            && rounded !== 'shaped-invert') {
            const token = NAMED_RADIUS_TOKEN[rounded]
            if (token) styles.push(`border-radius: ${token}`)
            return styles
        }

        /*********************************************************
         * Boolean or empty string
         *
         * @description
         * Inline copy of the `md` rung, for components whose SCSS does not
         * cover the class.
         ********************************************************/
        if (rounded === true || (typeof rounded === 'string' && rounded === '')) {
            styles.push(`border-radius: var(--origam-radius---md, 8px)`)
            return styles
        }

        if (typeof rounded === 'string') {
            const match = BORDER_RADIUS_REGEX.exec(rounded)?.groups
            if (match) {
                Object.keys(match).forEach((key) => {
                    const values = String(match[key]).split(' ')

                    styles.push(...formatRoundedStylesVar(values))
                })
            } else if (isCustomBorderRadius(rounded)) {
                /*********************************************************
                 * Free-form value
                 *
                 * @description
                 * What `BORDER_RADIUS_REGEX` cannot describe: a `var()`, a
                 * `calc()`, or a length in a unit it does not list. Emitted as
                 * written, like `convertToUnit` does for dimensions.
                 ********************************************************/
                styles.push(`border-radius: ${(rounded as string).trim()}`)
            } else if (!PREDEFINED_ROUNDED.includes(rounded as TRounded)) {
                warnUnsupportedProp(
                    name,
                    `rounded="${rounded}"`,
                    `unknown value. Accepted: ${Object.keys(UTILITY_RADIUS_FALLBACK).join(' | ')}, a named variant, or a CSS length.`
                )
            }
        } else if (typeof rounded === 'number') {
            styles.push(`border-radius: ${convertToUnit(rounded)}`)
        }

        return styles
    }

    const roundedStyles = computed(() => {
        const rounded = isRef(props) ? props.value : props.rounded

        const styles: Array<string> = shorthandStyles(rounded)

        /*********************************************************
         * Rungs 2 and 3 — the per-corner overrides
         *
         * @description
         * Both are gated on the props-object overload: the bare `Ref`
         * overload carries ONLY the shorthand scalar, so there is no
         * corner to read there (pinned by the back-compat spec).
         *
         * @description
         * Rung 2 — LOGICAL corners (`roundedStartStart` & co, issue
         * #1013), emitted as the native logical longhands
         * (`border-start-start-radius`). That is the same family the
         * 4-value shorthand emits, so these four address ONE of its
         * corners instead of all four.
         *
         * @description
         * Rung 3 — PHYSICAL corners (`border-top-left-radius`), pushed
         * last so they beat both the logical corners above and the
         * shorthand's own logical output, by declaration order.
         ********************************************************/
        if (!isRef(props)) {
            ROUNDED_LOGICAL_CORNER_MAP.forEach(({corner, prop}) => {
                const resolved = resolveRoundedCornerValue(props[prop])

                if (resolved) styles.push(`border-${corner}-radius: ${resolved}`)
            })

            ROUNDED_CORNER_MAP.forEach(({corner, prop}) => {
                const resolved = resolveRoundedCornerValue(props[prop])

                if (resolved) styles.push(`border-${corner}-radius: ${resolved}`)
            })
        }

        return styles
    })

    return {
        roundedClasses,
        roundedStyles
    }
}
