import { computed } from 'vue'
import { PADDING_REGEX } from '../../consts/Commons/padding.const'
import { PADDING_LOGICAL_AXIS_MAP, PADDING_LOGICAL_SIDE_MAP, PADDING_POSITION_MAP, SPACING_SCALE_STEPS } from '../../consts/Commons/spacing.const'

import type { IPaddingProps } from '../../interfaces/Commons/padding.interface'

import { convertToUnit } from '../../utils/Commons/commons.util'
import { getCurrentInstanceName } from '../../utils/Commons/getCurrentInstance.util'
import { formatPaddingStylesVar } from '../../utils/Commons/padding.util'
import { resolveSpacingValue } from '../../utils/Commons/spacing.util'

function isUtilityPaddingScale (value: unknown): value is string {
    return typeof value === 'string' && SPACING_SCALE_STEPS.includes(value)
}

/*********************************************************
 * usePadding
 *
 * @description
 * Resolves the `padding` prop (shorthand, axis and per-side overrides) into utility classes
 * and inline declarations, with the same precedence grammar as `useBorder` and `useMargin`.
 *
 * Precedence rule — SPECIFIC beats GLOBAL, always in this order, enforced
 * purely by PUSH ORDER onto the `styles` array (later declarations win
 * within the same inline `style` attribute — this holds even across
 * logical vs physical property syntax for the same box edge). Mirrors
 * `useBorder`'s table exactly, so the three spacing-ish surfaces
 * (border / padding / margin) share ONE grammar:
 *
 *   1. global `padding` shorthand (1/2/4-value, logical properties)
 *   2. logical-axis `paddingBlock` / `paddingInline`
 *   3. logical per-side `paddingInlineStart` / `paddingInlineEnd` /
 *      `paddingBlockStart` / `paddingBlockEnd` (issue #1013)
 *   4. physical per-side `paddingTop` / `paddingRight` / `paddingBottom` /
 *      `paddingLeft`
 *
 * So `paddingBlock` beats `padding` for the top+bottom edges, and
 * `paddingTop` beats both `padding` and `paddingBlock` for the top edge
 * specifically — each rung only overrides the edge(s) it actually
 * targets, everything else keeps cascading from the rung below.
 *
 * ⚠️ RUNGS 3 AND 4 ARE EQUALLY SPECIFIC, and that is the one rank in this
 * table that is a decision rather than a deduction. `paddingInlineStart`
 * and `paddingLeft` name the SAME edge under LTR horizontal-tb, so neither
 * is narrower than the other; push order alone decides, and we put the
 * physical one last. The reason is uniformity, not a claim that physical
 * is better: `ROUNDED_CORNER_MAP`'s header already documents the repo's
 * only other physical-vs-logical tiebreak resolving the same way, and two
 * opposite conventions across one prop surface is exactly the "half a
 * grid" that issue #1013 exists to remove. Settling it here rather than
 * leaving it emergent also matters because `useBorder` has to make the
 * identical call for `borderInlineStart` vs `borderLeft`.
 *
 * ⚠️ The 4-value `padding` shorthand distributes in the DS's
 * **Haut/Gauche/Bas/Droite** order, NOT the CSS clockwise order — an
 * intentional convention arbitrated in issue #216 (see
 * `formatPaddingStylesVar`). The per-side props exist precisely so a
 * consumer never has to know that: `paddingLeft="8px"` is unambiguous.
 *
 * Accepted per-side value forms are documented on `resolveSpacingValue`.
 ********************************************************/
export function usePadding (props: IPaddingProps, name = getCurrentInstanceName()) {

    const paddingClasses = computed(() => {
        const padding = props.padding
        const classes: Array<string> = []

        if (padding === true || padding === '') {
            classes.push(`${name}--padded`)
        }

        /*********************************************************
         * Scale step
         *
         * @description
         * Only the shorthand has a utility class. The directional props have
         * none and are inline only, see `paddingStyles`.
         ********************************************************/
        if (isUtilityPaddingScale(padding)) {
            classes.push(`origam--p-${padding}`)
        }

        return classes
    })

    const paddingStyles = computed(() => {
        const padding = props.padding
        const styles: Array<string> = []

        /*********************************************************
         * Rung 1: the padding shorthand
         *
         * @description
         * A scale step emits the utility class and an inline copy, because the
         * class ties with a (0,1,0) default rule of the component (#2025). The
         * directional rungs below still apply on top.
         ********************************************************/
        if (isUtilityPaddingScale(padding)) {
            styles.push(`padding: var(--origam-space---${padding}, ${Number(padding) * 4}px)`)
        } else if (typeof padding === 'string' && padding !== '') {
            const match = PADDING_REGEX.exec(padding)?.groups
            if (match) {
                Object.keys(match).forEach((key) => {
                    const values = String(match[key]).split(' ')

                    styles.push(...formatPaddingStylesVar(values))
                })
            }
        } else if (typeof padding === 'number') {
            styles.push(`padding: ${convertToUnit(padding)}`)
        }

        /*********************************************************
         * Rung 2: paddingBlock and paddingInline
         *
         * @description
         * Pushed after the shorthand and before the sides, so `paddingTop`
         * wins over `paddingBlock` for the top edge.
         ********************************************************/
        PADDING_LOGICAL_AXIS_MAP.forEach(({axis, prop}) => {
            const resolved = resolveSpacingValue(props[prop])

            if (resolved) styles.push(`padding-${axis}: ${resolved}`)
        })

        /*********************************************************
         * Rung 3 — logical per-side (issue #1013)
         *
         * @description
         * `paddingInlineStart` & co. Pushed AFTER the axis rung (one edge
         * is narrower than two) and BEFORE the physical loop, so
         * `paddingLeft` still wins for the edge they share.
         *
         * @description
         * That last tiebreak is a choice, not a specificity call: the two
         * spellings address the same edge, and physical winning is the
         * direction `ROUNDED_CORNER_MAP` already documents.
         ********************************************************/
        PADDING_LOGICAL_SIDE_MAP.forEach(({side, prop}) => {
            const resolved = resolveSpacingValue(props[prop])

            if (resolved) styles.push(`padding-${side}: ${resolved}`)
        })

        /*********************************************************
         * Rung 4: physical sides
         *
         * @description
         * Pushed last: the most specific value wins.
         ********************************************************/
        PADDING_POSITION_MAP.forEach(({side, prop}) => {
            const resolved = resolveSpacingValue(props[prop])

            if (resolved) styles.push(`padding-${side}: ${resolved}`)
        })

        return styles
    })

    return {
        paddingClasses,
        paddingStyles
    }
}
