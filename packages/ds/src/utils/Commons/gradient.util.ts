import type { IGradient, IGradientStop } from '../../interfaces/Commons/gradient.interface'
import type { TColor } from '../../types/Commons/color.type'
import type { TIntent } from '../../types/Commons/intent.type'

import { intentTokenBase, isIntent } from './color.util'

/*********************************************************
 * Gradients
 *
 * @description
 * ⛔ The colour composables test for a gradient first, otherwise
 * `linear-gradient(...)` would be warned about as a raw colour.
 ********************************************************/

const GRADIENT_FN_RE = /^\s*(repeating-)?(linear|radial|conic)-gradient\s*\(/i

/*********************************************************
 * PRESET_PREFIX
 *
 * @description
 * `gradient-{slug}` reads the `--origam-gradient---{slug}` variable.
 ********************************************************/
const PRESET_PREFIX = 'gradient-'

function isGradientString (value: string): boolean {
    return GRADIENT_FN_RE.test(value)
}

function isPresetString (value: string): boolean {
    return value.startsWith(PRESET_PREFIX) && value.length > PRESET_PREFIX.length
}

function isGradientObject (value: unknown): value is IGradient {
    if (value === null || typeof value !== 'object') return false
    const obj = value as Partial<IGradient>
    const hasShortForm = typeof obj.from === 'string' && typeof obj.to === 'string'
    const hasStops = Array.isArray(obj.stops) && obj.stops.length >= 2
    return hasShortForm || hasStops
}

/**
 * Type guard: does `value` carry gradient semantics?
 *
 *   - Direct CSS function string (`linear-gradient(...)`, …).
 *   - Preset name (`gradient-sunset`).
 *   - {@link IGradient} object.
 *
 * Returns `false` for intents, hex colors, transparent, null, undefined.
 */
export function isGradient (value: unknown): boolean {
    if (typeof value === 'string') {
        return isGradientString(value) || isPresetString(value)
    }
    return isGradientObject(value)
}

function resolveStopColor (color: TIntent | string): string {
    if (isIntent(color)) {
        return `var(--origam-color__${intentTokenBase(color)}---bg)`
    }
    return color
}

/*********************************************************
 * resolveDirection
 *
 * @description
 * A number becomes degrees and a string is kept. Defaults to 135deg, and to
 * `circle at center` for a radial gradient.
 ********************************************************/
function resolveDirection (
    type: 'linear' | 'radial' | 'conic',
    direction: number | string | undefined
): string {
    if (direction === undefined || direction === null || direction === '') {
        if (type === 'radial') return 'circle at center'
        if (type === 'conic') return 'from 0deg at 50% 50%'
        return '135deg'
    }
    if (typeof direction === 'number') return `${direction}deg`
    return direction
}

/**
 * Build the CSS gradient function call from a structured {@link IGradient}
 * descriptor. Pure — no side effects, no warning.
 *
 *   { from: 'primary', to: 'success' }
 *     → 'linear-gradient(135deg, var(--origam-color__action--primary---bg), var(--origam-color__feedback--success---bg))'
 *
 *   { type: 'radial', stops: [{ color: '#fff', position: 0 }, { color: '#000', position: 100 }] }
 *     → 'radial-gradient(circle at center, #fff 0%, #000 100%)'
 */
export function gradientFromObject (g: IGradient): string {
    const type: 'linear' | 'radial' | 'conic' = g.type ?? 'linear'
    const directionPart = resolveDirection(type, g.direction)

    let stopsPart = ''
    if (Array.isArray(g.stops) && g.stops.length >= 2) {
        stopsPart = g.stops
            .map((s: IGradientStop) => `${resolveStopColor(s.color)} ${s.position}%`)
            .join(', ')
    } else if (g.from && g.to) {
        const parts: string[] = [resolveStopColor(g.from)]
        if (g.via) parts.push(resolveStopColor(g.via))
        parts.push(resolveStopColor(g.to))
        stopsPart = parts.join(', ')
    } else {
        stopsPart = 'transparent, transparent'
    }

    return `${type}-gradient(${directionPart}, ${stopsPart})`
}

/**
 * Resolve any gradient-flavoured input into a CSS `background-image`
 * value (the `linear-gradient(…)` / `radial-gradient(…)` / preset
 * `var(--origam-gradient---*)` string).
 *
 * Caller is responsible for wrapping it in the right declaration —
 * either `background-image: <value>` (default) or the `background-clip:
 * text` triad when applied to a foreground.
 *
 * Returns an empty string for non-gradient inputs (so callers can use
 * the return value as a truthiness check).
 */
export function resolveGradient (value: TColor | IGradient): string {
    if (value === null || value === undefined || value === false) return ''
    if (typeof value === 'string') {
        if (isGradientString(value)) return value
        if (isPresetString(value)) {
            const slug = value.slice(PRESET_PREFIX.length)
            return `var(--origam-gradient---${slug})`
        }
        return ''
    }
    if (isGradientObject(value)) return gradientFromObject(value)
    return ''
}
