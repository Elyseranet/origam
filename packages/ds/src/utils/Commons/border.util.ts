import { BORDER_REGEX } from '../../consts/Commons/border.const'
import type { TDirectionBoth, TLogicalSide } from '../../types/Commons/anchor.type'
import type { TBorderLogicalAxis } from '../../types/Commons/border.type'
import type { TColor } from '../../types/Commons/color.type'
import type { TIntent } from '../../types/Commons/intent.type'

import { isEmpty } from './commons.util'
import { isCssColor, isIntent, tokenForegroundForIntent } from './color.util'
import { isGradient } from './gradient.util'

/**
 * Format border styles var.
 *
 * @param values …
 * @param type   …
 */
export function formatBorderStylesVar (values: Array<string>, type: string) {
    const styles = []

    switch (values.length) {
        case 1 :
            styles.push(`border-${type}: ${values[0]}`)
            break
        case 2 :
            styles.push(`border-block-${type}: ${values[0]}`)
            styles.push(`border-inline-${type}: ${values[1]}`)
            break
        case 4 :
            styles.push(`border-block-start-${type}: ${values[0]}`)
            styles.push(`border-block-end-${type}: ${values[2]}`)
            styles.push(`border-inline-start-${type}: ${values[1]}`)
            styles.push(`border-inline-end-${type}: ${values[3]}`)
            break
    }

    return styles
}

/*********************************************************
 * parseBorderPositionValue
 *
 * @description
 * Parses a single-side border value into width, style and color;
 * style defaults to `solid`. Returns `null` when nothing can be
 * read.
 *
 * @remarks
 * Uses `BORDER_REGEX`, the same grammar as the `border` shorthand,
 * so both read a value alike. A per-side value describes one side
 * only.
 *
 * An omitted color stays empty, so the component token, else
 * `currentColor`, paints it. An unparsable or empty value returns
 * `null` so the caller does not emit a blank declaration such as
 * `border-top-width: `.
 *
 * @param value Border value such as `2px dashed red`.
 * @returns Width, style and color, or `null`.
 ********************************************************/
export function parseBorderPositionValue (value: string): { width: string, style: string, color: string } | null {
    const match = BORDER_REGEX.exec(value)?.groups
    if (!match) return null

    const width = String(match.width ?? '').trim()
    let style = String(match.style ?? '').trim()
    const color = String(match.color ?? '').trim()

    if (isEmpty(width) && isEmpty(style) && isEmpty(color)) return null

    if (isEmpty(style)) style = 'solid'

    return {width, style, color}
}

/*********************************************************
 * formatBorderPositionStylesVar
 *
 * @description
 * Builds the CSS border declarations of one side or logical axis
 * from its width, style and color.
 *
 * @remarks
 * Physical sides, logical axes and logical sides all share the
 * `border-{position}-{width,style,color}` template, hence one
 * formatter. The 1/2/4-value distribution of the `border` shorthand
 * is a separate concern (`formatBorderStylesVar`).
 *
 * @param position Side or logical axis, such as `top` or
 * `inline-start`.
 * @param facets Width, style and color to declare.
 * @returns One declaration per provided facet.
 ********************************************************/
export function formatBorderPositionStylesVar (position: TDirectionBoth | TBorderLogicalAxis | TLogicalSide, facets: { width?: string, style?: string, color?: string }): Array<string> {
    const styles: Array<string> = []

    if (!isEmpty(facets.width)) styles.push(`border-${position}-width: ${facets.width}`)
    if (!isEmpty(facets.style)) styles.push(`border-${position}-style: ${facets.style}`)
    if (!isEmpty(facets.color)) styles.push(`border-${position}-color: ${facets.color}`)

    return styles
}

/*********************************************************
 * resolveBorderSideColor
 *
 * @description
 * Resolves an intent or CSS color into a border color; returns
 * `null` for gradients and unknown values.
 *
 * @remarks
 * A border is a stroke, not a filled surface, so an intent resolves
 * through `tokenForegroundForIntent`, the token family of the
 * `color` prop, not a background token. CSS `border-color` has no
 * gradient form (only `border-image` does), hence gradients are
 * dropped.
 *
 * @param value Intent or CSS color.
 * @returns The CSS color, or `null`.
 ********************************************************/
export function resolveBorderSideColor (value: TColor): string | null {
    if (!value) return null
    if (isGradient(value)) return null
    if (isIntent(value as string)) return tokenForegroundForIntent(value as TIntent)
    if (typeof value === 'string' && isCssColor(value)) return value

    return null
}
