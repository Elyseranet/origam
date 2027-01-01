import { ACCENT_INDICATOR, ACCENT_INDICATOR_FG, BCO, BLK_CLMP, BLK_THRS, CIELAB_FORWARD_TRANSFORM, CIELAB_REVERSE_TRANSFORM, COLOR_ACTIVE_MIX_PCT, COLOR_DELTA_Y_MIN, COLOR_HOVER_MIX_PCT, COLOR_INTENTS, COLOR_MAPPERS, COLOR_UTILITY_INTENTS, CSS_COLOR_REGEX, CSS_NAMED_COLORS, GCO, LO_CLIP, LO_CON_FACTOR, LO_CON_OFFSET, LO_CON_THRESH, MAIN_TRC, NORM_BG, NORM_TXT, RCO, REV_BG, REV_TXT, SCALE_B_O_W, SCALE_W_O_B, SRGB_FORWARD_MATRIX, SRGB_FORWARD_TRANSFORM, SRGB_REVERSE_MATRIX, SRGB_REVERSE_TRANSFORM, TONAL_TOKENS } from '../../consts/Commons/color.const'

import { INTENT } from '../../enums/Commons/intent.enum'
import { BG_FG_ROLE } from '../../enums/Commons/color.enum'

import type { TBgFgRole, TColor, TColorType, THex, THSLA, THSVA, TLAB, TRGBA, TXYZ } from '../../types/Commons/color.type'
import type { ITonalTokens } from '../../interfaces/Commons/tonal.interface'
import type { TIntent } from '../../types/Commons/intent.type'

// Direct imports from sibling util files (NOT the barrel) to avoid a
// circular `utils/index → color.util → utils/index` chain. The barrel
// cycle worked for the pre-existing exports thanks to ES module live
// bindings, but vitest's module loader (vite-node) returns `undefined`
// for late-added exports under that cycle — caught when the newly-added
// `isIntent` / `isUtilityIntent` helpers landed in this file. Sidestep
// the cycle entirely by importing from the source files directly.
import { chunk, clamp, has, int, padEnd } from './commons.util'
import { consoleWarn } from './console.util'

const UNSAFE_CSS_VALUE = /[;{}\\<>@]|\/\*|\b(?:url|image|image-set|src|expression)\s*\(/i

/*********************************************************
 * isCssColor
 *
 * @description
 * Recognise any string the CSS engine treats as a colour:
 *   - hex (`#abc`, `#aabbcc`, `#aabbccdd`)
 *   - functional notation (`rgb()`, `rgba()`, `hsl()`, `hsla()`,
 *     `hwb()`, `lab()`, `lch()`, `oklab()`, `oklch()`, `color()`,
 *     `color-mix()`)
 *   - CSS variable (`var(--…)`)
 *   - one of the 148 named colours OR a CSS-wide keyword
 *     (`transparent`, `currentColor`, `inherit`, …)
 *
 * @description
 * `color-mix` was added ADR-005 (Kbd pilot): it is a real CSS `<color>`
 * function (e.g. `color-mix(in srgb, currentColor 8%, transparent)`, the
 * literal value the pre-migration `OrigamKbd` `tonal` variant SCSS used for
 * its background). Before this fix the alternation only recognised bare
 * `color(...)` (CSS Color() Level 4), so `color-mix(...)` silently fell
 * through — NOT a regression risk: no caller could have been relying on a
 * `color-mix(...)` string being silently dropped as "expected" behaviour.
 * `useElevation`'s equivalent custom-value detector
 * (`CUSTOM_BOX_SHADOW_REGEX`) already listed `color-mix` — this brings
 * `isCssColor` in line with it.
 *
 * @description
 * #1674 — the value is interpolated into `prop: ${color}`, so anything that can
 * end the declaration (`;`), escape the block (`{ }` `\` `<` `>`), open a
 * comment or fetch a resource (`url(`…) is refused.
 ********************************************************/
export function isCssColor (color?: string | null | false): boolean {
    return !!color && !UNSAFE_CSS_VALUE.test(color) && (
        /^(#|var\(--|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color-mix|light-dark|color)\()/i.test(color) ||
        CSS_NAMED_COLORS.has(color.toLowerCase())
    )
}

/*********************************************************
 * isChartRawColor
 *
 * @description
 * Whether a chart color is a ready-to-use CSS value rather than an
 * intent name.
 *
 * @param raw Color or intent name.
 * @returns `true` for a CSS value.
 ********************************************************/
export function isChartRawColor (raw: string): boolean {
    return /^(#|rgb|hsl|var|currentColor|transparent|linear-gradient|radial-gradient|conic-gradient)/i.test(raw) || isCssColor(raw)
}

/*********************************************************
 * isParsableColor
 *
 * @description
 * Is parsable color.
 *
 * @description
 * @description
 * A CSS colour is "parsable" when `parseColor()` (below) can actually
 * compute its RGBA components in JS — used to gate the auto-contrast
 * (`getForeground`) path. `var(--…)` references are excluded because their
 * final value is only known to the browser. `color-mix(...)` is excluded
 * for the same reason PLUS one more: its operands are frequently
 * `currentColor` or another `var(--…)`, which have no static value at all
 * — `parseColor` has no case for the `color-mix` function and would throw.
 * `isCssColor` recognising `color-mix` (so it still renders verbatim via
 * the "custom value" style channel) does NOT make it parsable.
 *
 * @description
 * @param color …
 * @returns …
 ********************************************************/
export function isParsableColor (color: string): boolean {
    return isCssColor(color) && !/^((rgb|hsl)a?\()?var\(--/.test(color) && !/^color-mix\(/i.test(color)
}

/*********************************************************
 * isCompleteCssColor
 *
 * @description
 * Like `isCssColor`, but a hex value must have 3, 4, 6 or 8 digits.
 * Use it before committing a typed color.
 *
 * @param color Typed color.
 * @returns `true` when the color is syntactically complete.
 *
 * @remarks
 * `isCssColor` only checks the `#` prefix for hex, which is harmless for
 * styling but wrong for a commit gate: typing `#ff00aa` goes through `#f`,
 * `#ff`…
 ********************************************************/
export function isCompleteCssColor (color: string): boolean {
    if (!color) return false

    if (color.startsWith('#')) {
        return /^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(color)
    }

    return isCssColor(color)
}

/*********************************************************
 * parseColor
 *
 * @description
 * Parse color.
 *
 * @description
 * @param color …
 * @returns …
 ********************************************************/
export function parseColor (color: TColorType): TRGBA {
    if (typeof color === 'number') {
        if (isNaN(color) || color < 0 || color > 0xFFFFFF) { // int can't have opacity
            consoleWarn(`'${color}' is not a valid hex color`)
        }

        return {
            r: (color & 0xFF0000) >> 16,
            g: (color & 0xFF00) >> 8,
            b: (color & 0xFF)
        }
    } else if (typeof color === 'string') {
        const cssColor = CSS_COLOR_REGEX.exec(color)

        return cssColor ? parseCssFunctionColor(cssColor.groups!) : parseHexColor(color)
    } else if (typeof color === 'object') {
        const rgba = parseColorObject(color)

        if (rgba) return rgba
    }

    throw new TypeError(`Invalid color: ${color == null ? color : (String(color) || (color as any).constructor.name)}\nExpected #hex, #hexa, rgb(), rgba(), hsl(), hsla(), object or number`)
}

/*********************************************************
 * parseCssFunctionColor
 *
 * @description
 * `rgb()` / `rgba()` / `hsl()` / `hsla()` string, from the named groups of `CSS_COLOR_REGEX`.
 ********************************************************/
function parseCssFunctionColor (groups: Record<string, string>): TRGBA {
    const {fn, values} = groups as { fn: keyof typeof COLOR_MAPPERS, values: string }
    const realValues = values.split(/,\s*/)
        .map(v => {
            if (v.endsWith('%') && ['hsl', 'hsla', 'hsv', 'hsva'].includes(fn)) {
                return parseFloat(v) / 100
            } else {
                return parseFloat(v)
            }
        }) as [number, number, number, number?]

    return COLOR_MAPPERS[fn](...realValues)
}

/*********************************************************
 * parseHexColor
 *
 * @description
 * `#hex` / `#hexa` string (the leading `#` is optional).
 ********************************************************/
function parseHexColor (color: string): TRGBA {
    let hex = color.startsWith('#') ? color.slice(1) : color

    if ([3, 4].includes(hex.length)) {
        hex = hex.split('').map(char => char + char).join('')
    } else if (![6, 8].includes(hex.length)) {
        consoleWarn(`'${color}' is not a valid hex(a) color`)
    }

    const integer = int(hex, 16)
    if (isNaN(integer) || integer < 0 || integer > 0xFFFFFFFF) {
        consoleWarn(`'${color}' is not a valid hex(a) color`)
    }

    return HexToRGB(hex as THex)
}

/*********************************************************
 * parseColorObject
 *
 * @description
 * `{r,g,b}` / `{h,s,l}` / `{h,s,v}` object, or `undefined` when it is none of them.
 ********************************************************/
function parseColorObject (color: object): TRGBA | undefined {
    if (has(color, ['r', 'g', 'b'])) {
        return color as TRGBA
    } else if (has(color, ['h', 's', 'l'])) {
        return HSVtoRGB(HSLtoHSV(color as THSLA))
    } else if (has(color, ['h', 's', 'v'])) {
        return HSVtoRGB(color as THSVA)
    }

    return undefined
}

/*********************************************************
 * getForeground
 *
 * @description
 * Get foreground.
 *
 * @description
 * @param color …
 ********************************************************/
export function getForeground (color: TColorType) {
    const blackContrast = Math.abs(APCAcontrast(parseColor(0), parseColor(color)))
    const whiteContrast = Math.abs(APCAcontrast(parseColor(0xffffff), parseColor(color)))

    // Prefer white text if both have an acceptable contrast ratio
    return whiteContrast > Math.min(blackContrast, 50) ? '#fff' : '#000'
}

/*********************************************************
 * HSLtoRGB
 *
 * @description
 * Hs lto rgb.
 *
 * @description
 * @param hsla …
 * @returns …
 ********************************************************/
export function HSLtoRGB (hsla: THSLA): TRGBA {
    return HSVtoRGB(HSLtoHSV(hsla))
}

/*********************************************************
 * RGBtoHSV
 *
 * @description
 * Rg bto hsv.
 *
 * @description
 * @param rgba …
 * @returns …
 ********************************************************/
export function RGBtoHSV (rgba: TRGBA): THSVA {
    if (!rgba) return {h: 0, s: 1, v: 1, a: 1}

    const r = rgba.r / 255
    const g = rgba.g / 255
    const b = rgba.b / 255
    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)

    let h = 0

    if (max !== min) {
        if (max === r) {
            h = 60 * (0 + ((g - b) / (max - min)))
        } else if (max === g) {
            h = 60 * (2 + ((b - r) / (max - min)))
        } else if (max === b) {
            h = 60 * (4 + ((r - g) / (max - min)))
        }
    }

    if (h < 0) h = h + 360

    const s = max === 0 ? 0 : (max - min) / max
    const hsv = [h, s, max]

    return {h: hsv[0], s: hsv[1], v: hsv[2], a: rgba.a}
}

/*********************************************************
 * HSVtoHSL
 *
 * @description
 * Hs vto hsl.
 *
 * @description
 * @param hsva …
 * @returns …
 ********************************************************/
export function HSVtoHSL (hsva: THSVA): THSLA {
    const {h, s, v, a} = hsva

    const l = v - (v * s / 2)

    const sprime = l === 1 || l === 0 ? 0 : (v - l) / Math.min(l, 1 - l)

    return {h, s: sprime, l, a}
}

/*********************************************************
 * HSLtoHSV
 *
 * @description
 * Hs lto hsv.
 *
 * @description
 * @param hsl …
 * @returns …
 ********************************************************/
export function HSLtoHSV (hsl: THSLA): THSVA {
    const {h, s, l, a} = hsl

    const v = l + s * Math.min(l, 1 - l)

    const sprime = v === 0 ? 0 : 2 - (2 * l / v)

    return {h, s: sprime, v, a}
}

/*********************************************************
 * RGBtoCSS
 *
 * @description
 * Converts an RGB(A) object to a CSS `rgb()` or `rgba()` string.
 *
 * @param {r, g, b, a} Red, green and blue channels (0 to 255) and
 * optional alpha.
 ********************************************************/
export function RGBtoCSS ({r, g, b, a}: TRGBA): string {
    return a === undefined ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${a})`
}

/*********************************************************
 * HSVtoCSS
 *
 * @description
 * Hs vto css.
 *
 * @description
 * @param hsva …
 * @returns …
 ********************************************************/
export function HSVtoCSS (hsva: THSVA): string {
    return RGBtoCSS(HSVtoRGB(hsva))
}

/*********************************************************
 * toHex
 *
 * @description
 * To hex.
 *
 * @description
 * @param v …
 ********************************************************/
export function toHex (v: number) {
    const h = Math.round(v).toString(16)
    return ('00'.slice(0, 2 - h.length) + h).toUpperCase()
}

/*********************************************************
 * RGBtoHex
 *
 * @description
 * Converts an RGB(A) object to a hex color.
 *
 * @param {r, g, b, a} Red, green and blue channels (0 to 255) and
 * optional alpha.
 ********************************************************/
export function RGBtoHex ({r, g, b, a}: TRGBA): THex {
    return `#${[
        toHex(r),
        toHex(g),
        toHex(b),
        a !== undefined ? toHex(Math.round(a * 255)) : ''
    ].join('')}` as THex
}

/*********************************************************
 * HexToRGB
 *
 * @description
 * Hex to rgb.
 *
 * @description
 * @param hex …
 * @returns …
 ********************************************************/
export function HexToRGB (hex: THex): TRGBA {
    hex = parseHex(hex)
    const [r, g, b, a] = chunk(hex, 2).map((c: string) => int(c, 16))
    const alpha = a === undefined ? a : (a / 255)

    return {r, g, b, a: alpha}
}

/*********************************************************
 * HexToHSV
 *
 * @description
 * Hex to hsv.
 *
 * @description
 * @param hex …
 * @returns …
 ********************************************************/
export function HexToHSV (hex: THex): THSVA {
    const rgb = HexToRGB(hex)
    return RGBtoHSV(rgb)
}

/*********************************************************
 * HSVtoHex
 *
 * @description
 * Hs vto hex.
 *
 * @description
 * @param hsva …
 * @returns …
 ********************************************************/
export function HSVtoHex (hsva: THSVA): THex {
    return RGBtoHex(HSVtoRGB(hsva))
}

/*********************************************************
 * HSVtoRGB
 *
 * @description
 * Hs vto rgb.
 *
 * @description
 * @param hsva …
 * @returns …
 ********************************************************/
export function HSVtoRGB (hsva: THSVA): TRGBA {
    const {h, s, v, a} = hsva
    const f = (n: number) => {
        const k = (n + (h / 60)) % 6
        return v - v * s * Math.max(Math.min(k, 4 - k, 1), 0)
    }

    const rgb = [f(5), f(3), f(1)].map(v => Math.round(v * 255))

    return {r: rgb[0], g: rgb[1], b: rgb[2], a}
}

/*********************************************************
 * parseHex
 *
 * @description
 * Parse hex.
 *
 * @description
 * @param hex …
 * @returns …
 ********************************************************/
export function parseHex (hex: string): THex {
    if (hex.startsWith('#')) {
        hex = hex.slice(1)
    }

    hex = hex.replace(/([^0-9a-f])/gi, 'F')

    if (hex.length === 3 || hex.length === 4) {
        hex = hex.split('').map(x => x + x).join('')
    }

    if (hex.length !== 6) {
        hex = padEnd(padEnd(hex, 6), 8, 'F')
    }

    return hex as THex
}

/*********************************************************
 * lighten
 *
 * @description
 * Lighten.
 *
 * @description
 * @param value  …
 * @param amount …
 * @returns …
 ********************************************************/
export function lighten (value: TRGBA, amount: number): TRGBA {
    const lab = XyztoLab(RgbtoXyz(value))
    lab[0] = lab[0] + amount * 10

    return XyzToRgb(LabtoXyz(lab))
}

/*********************************************************
 * darken
 *
 * @description
 * Darken.
 *
 * @description
 * @param value  …
 * @param amount …
 * @returns …
 ********************************************************/
export function darken (value: TRGBA, amount: number): TRGBA {
    const lab = XyztoLab(RgbtoXyz(value))
    lab[0] = lab[0] - amount * 10

    return XyzToRgb(LabtoXyz(lab))
}

/*********************************************************
 * getContrast
 *
 * @description
 * Get contrast.
 *
 * @description
 * @param first  …
 * @param second …
 ********************************************************/
export function getContrast (first: TColorType, second: TColorType) {
    const l1 = getLuma(first)
    const l2 = getLuma(second)

    const light = Math.max(l1, l2)
    const dark = Math.min(l1, l2)

    return (light + 0.05) / (dark + 0.05)
}

/*********************************************************
 * getLuma
 *
 * @description
 * Get luma.
 *
 * @description
 * @param color …
 ********************************************************/
export function getLuma (color: TColorType) {
    const rgb = parseColor(color)

    return RgbtoXyz(rgb)[1]
}

/*********************************************************
 * parseGradient
 *
 * @description
 * Parse gradient.
 *
 * @description
 * @param gradient …
 * @param colors   …
 ********************************************************/
export function parseGradient (
    gradient: string,
    colors: Record<string, Record<string, string>>
) {
    return gradient.replace(/([a-z]+(\s[a-z]+-[1-5])?)(?=$|,)/gi, x => {
        return classToHex(x, colors) || x
    }).replace(/(rgba\()#[0-9a-f]+(?=,)/gi, x => {
        return 'rgba(' + Object.values(HexToRGB(parseHex(x.replace(/rgba\(/, '')))).slice(0, 3).join(',')
    })
}

/*********************************************************
 * classToHex
 *
 * @description
 * Class to hex.
 *
 * @description
 * @param color  …
 * @param colors …
 * @returns …
 ********************************************************/
export function classToHex (
    color: string,
    colors: Record<string, Record<string, string>>
): string {
    const parts = color.toString().trim().split(' ', 2) as Array<(string | undefined)>
    const colorName = parts[0]
    const colorModifier = parts[1]?.replace(/-/g, '')

    let hexColor = ''
    if (colorName && colorName in colors) {
        if (colorModifier && colorModifier in colors[colorName]) {
            hexColor = colors[colorName][colorModifier]
        } else if ('base' in colors[colorName]) {
            hexColor = colors[colorName].base
        }
    }

    return hexColor
}

/*********************************************************
 * XyzToRgb
 *
 * @description
 * Xyz to rgb.
 *
 * @description
 * @param xyz …
 * @returns …
 ********************************************************/
export function XyzToRgb (xyz: TXYZ): TRGBA {
    const rgb: number[] = Array(3)
    const transform = SRGB_FORWARD_TRANSFORM
    const matrix = SRGB_FORWARD_MATRIX

    // Matrix transform, then gamma adjustment
    for (let i = 0; i < 3; ++i) {
        // Rescale back to [0, 255]
        rgb[i] = Math.round(clamp(transform(
            matrix[i][0] * xyz[0] +
            matrix[i][1] * xyz[1] +
            matrix[i][2] * xyz[2]
        )) * 255)
    }

    return {
        r: rgb[0],
        g: rgb[1],
        b: rgb[2]
    }
}

/*********************************************************
 * RgbtoXyz
 *
 * @description
 * Converts an sRGB color to the CIE XYZ color space.
 *
 * @param {r, g, b} sRGB channels from 0 to 255.
 ********************************************************/
export function RgbtoXyz ({r, g, b}: TRGBA): TXYZ {
    const xyz: TXYZ = [0, 0, 0]
    const transform = SRGB_REVERSE_TRANSFORM
    const matrix = SRGB_REVERSE_MATRIX

    // Rescale from [0, 255] to [0, 1] then adjust sRGB gamma to linear RGB
    const rLinear = transform(r / 255)
    const gLinear = transform(g / 255)
    const bLinear = transform(b / 255)

    // Matrix color space transform
    for (let i = 0; i < 3; ++i) {
        xyz[i] = matrix[i][0] * rLinear + matrix[i][1] * gLinear + matrix[i][2] * bLinear
    }

    return xyz
}

/*********************************************************
 * XyztoLab
 *
 * @description
 * Xyzto lab.
 *
 * @description
 * @param xyz …
 * @returns …
 ********************************************************/
export function XyztoLab (xyz: TXYZ): TLAB {
    const transform = CIELAB_FORWARD_TRANSFORM
    const transformedY = transform(xyz[1])

    return [
        116 * transformedY - 16,
        500 * (transform(xyz[0] / 0.95047) - transformedY),
        200 * (transformedY - transform(xyz[2] / 1.08883))
    ]
}

/*********************************************************
 * LabtoXyz
 *
 * @description
 * Labto xyz.
 *
 * @description
 * @param lab …
 * @returns …
 ********************************************************/
export function LabtoXyz (lab: TLAB): TXYZ {
    const transform = CIELAB_REVERSE_TRANSFORM
    const Ln = (lab[0] + 16) / 116
    return [
        transform(Ln + lab[1] / 500) * 0.95047,
        transform(Ln),
        transform(Ln - lab[2] / 200) * 1.08883
    ]
}

/*********************************************************
 * APCAcontrast
 *
 * @description
 * Apc acontrast.
 *
 * @description
 * @param text       …
 * @param background …
 ********************************************************/
export function APCAcontrast (text: TRGBA, background: TRGBA) {
    // Linearize sRGB
    const Rtxt = (text.r / 255) ** MAIN_TRC
    const Gtxt = (text.g / 255) ** MAIN_TRC
    const Btxt = (text.b / 255) ** MAIN_TRC

    const Rbg = (background.r / 255) ** MAIN_TRC
    const Gbg = (background.g / 255) ** MAIN_TRC
    const Bbg = (background.b / 255) ** MAIN_TRC

    // Apply the standard coefficients and sum to Y
    let Ytxt = (Rtxt * RCO) + (Gtxt * GCO) + (Btxt * BCO)
    let Ybg = (Rbg * RCO) + (Gbg * GCO) + (Bbg * BCO)

    // Soft clamp Y when near black.
    // Now clamping all colors to prevent crossover errors
    if (Ytxt <= BLK_THRS) Ytxt += (BLK_THRS - Ytxt) ** BLK_CLMP
    if (Ybg <= BLK_THRS) Ybg += (BLK_THRS - Ybg) ** BLK_CLMP

    // Return 0 Early for extremely low ∆Y (lint trap #1)
    if (Math.abs(Ybg - Ytxt) < COLOR_DELTA_Y_MIN) return 0.0

    // SAPC CONTRAST

    let outputContrast: number // For weighted final values
    if (Ybg > Ytxt) {
        // For normal polarity, black text on white
        // Calculate the SAPC contrast value and scale

        const SAPC = ((Ybg ** NORM_BG) - (Ytxt ** NORM_TXT)) * SCALE_B_O_W

        // NEW! SAPC SmoothScale™
        // Low Contrast Smooth Scale Rollout to prevent polarity reversal
        // and also a low clip for very low contrasts (lint trap #2)
        // much of this is for very low contrasts, less than 10
        // therefore for most reversing needs, only LO_CON_OFFSET is important
        if (SAPC < LO_CLIP) outputContrast = 0.0
        else if (SAPC < LO_CON_THRESH) outputContrast = SAPC - SAPC * LO_CON_FACTOR * LO_CON_OFFSET
        else outputContrast = SAPC - LO_CON_OFFSET
    } else {
        // For reverse polarity, light text on dark
        // WoB should always return negative value.

        const SAPC = ((Ybg ** REV_BG) - (Ytxt ** REV_TXT)) * SCALE_W_O_B

        if (SAPC > -LO_CLIP) outputContrast = 0.0
        else if (SAPC > -LO_CON_THRESH) outputContrast = SAPC - SAPC * LO_CON_FACTOR * LO_CON_OFFSET
        else outputContrast = SAPC + LO_CON_OFFSET
    }

    return outputContrast * 100
}

// ════════════════════════════════════════════════════════════════════════════
// Intent / token-cascade helpers (consumed by useColor & useColorEffect)
// ════════════════════════════════════════════════════════════════════════════
// Pure helpers that translate a semantic intent ('primary', 'danger', …) into
// the right CSS token reference. Kept in this util file (NOT inline in the
// composable) per project rule: composables hold ONLY `use*` functions.

/*********************************************************
 * isIntent
 *
 * @description
 * Type guard: is `v` a known semantic intent?
 ********************************************************/
export function isIntent (v: TColor | TIntent | null | undefined): v is TIntent {
    return typeof v === 'string' && COLOR_INTENTS.has(v)
}

/*********************************************************
 * isUtilityIntent
 *
 * @description
 * Type guard: is `v` an intent for which a global utility class ships
 * (`.origam--bg-<intent>` / `.origam--color-<intent>`)? `ghost` is
 * intentionally excluded — the design system does not ship
 * `.origam--bg-ghost`.
 ********************************************************/
export function isUtilityIntent (v: TColor | TIntent | null | undefined): v is TIntent {
    return typeof v === 'string' && COLOR_UTILITY_INTENTS.has(v)
}

/*********************************************************
 * intentTokenBase
 *
 * @description
 * Resolve the token-base prefix (BEM block + modifier, without the
 * `--origam-color__` / `---<prop>` envelope) for a given intent.
 * Drives every other helper below:
 *
 * @description
 *   'neutral'  → 'action--secondary'
 *   'primary'  → 'action--primary'
 *   'success'  → 'feedback--success'
 *   'danger'   → 'feedback--danger'
 *   …
 *
 * @description
 * Consumed as ``var(--origam-color__${base}---${slot})`` — the BEM
 * grammar matches the rest of the token namespace (`__` between
 * domain and block, `--` between block and modifier, `---` before the
 * property/slot).
 ********************************************************/
export function intentTokenBase (intent: TIntent): string {
    if (intent === 'neutral') return 'action--secondary'
    if (intent === 'success' || intent === 'warning' || intent === 'danger' || intent === 'info') {
        return `feedback--${intent}`
    }
    // primary / secondary / accent / ghost
    return `action--${intent}`
}

/*********************************************************
 * intentBgExpr
 *
 * @description
 * Emit a state-aware bg expression for an intent:
 *
 * @description
 *   • `default`  → `var(--…-bg)`
 *   • `hover`    → `var(--…-bgHover, color-mix(in srgb, var(--…-bg), black 20%))`
 *   • `active`   → `var(--…-bgActive, color-mix(in srgb, var(--…-bg), black 30%))`
 *
 * @description
 * There is no `disabled` rung — disabled is an opacity veil, not a token
 * swap. See `BG_FG_ROLE` (#823) for why emitting one would erase the
 * surface rather than repaint it.
 ********************************************************/
export function intentBgExpr (intent: TIntent, role: TBgFgRole): string {
    const base = intentTokenBase(intent)
    const baseVar = `var(--origam-color__${base}---bg)`
    if (role === 'default') return baseVar
    const pct = role === 'hover' ? COLOR_HOVER_MIX_PCT : COLOR_ACTIVE_MIX_PCT
    const slot = role === 'hover' ? 'bgHover' : 'bgActive'
    return `var(--origam-color__${base}---${slot}, color-mix(in srgb, ${baseVar}, black ${pct}%))`
}

/*********************************************************
 * intentFgExpr
 *
 * @description
 * Foreground stays the same hue across every role by design — we darken
 * the surface around the text, the text itself keeps the WCAG-paired
 * contrast token. `role` is therefore accepted for signature symmetry with
 * `intentBgExpr` and does not branch (there is no `disabled` rung — #823).
 *
 * @param _role State role; all roles give the same color.
 ********************************************************/
export function intentFgExpr (intent: TIntent, _role: TBgFgRole): string {
    const base = intentTokenBase(intent)
    return `var(--origam-color__${base}---fg)`
}

/*********************************************************
 * intentIndicatorExpr
 *
 * @description
 * Color of a thin data mark for an intent; `accent` uses its darker
 * indicator color.
 *
 * @param intent Intent of the mark.
 * @returns A CSS color expression.
 *
 * @remarks
 * Every intent but `accent` uses its `bg` token. Labels drawn on an accent
 * mark take `indicatorFg`.
 ********************************************************/
export function intentIndicatorExpr (intent: TIntent): string {
    return intent === INTENT.ACCENT ? ACCENT_INDICATOR : intentBgExpr(intent, 'default')
}

/*********************************************************
 * indicatorColor
 *
 * @description
 * Replaces `accent` with its indicator color and returns other
 * values unchanged.
 *
 * @param value Color or intent.
 * @returns The indicator color for `accent`, else the value.
 ********************************************************/
export function indicatorColor<T> (value: T): T | string {
    return value === INTENT.ACCENT ? ACCENT_INDICATOR : value
}

/*********************************************************
 * indicatorLabelStyle
 *
 * @description
 * Text color style for a label drawn on an accent data mark,
 * otherwise `undefined`.
 *
 * @param markColor Color of the mark carrying the label.
 * @returns A `fill` style, or `undefined`.
 ********************************************************/
export function indicatorLabelStyle (markColor: string | undefined): { fill: string } | undefined {
    return markColor?.includes(ACCENT_INDICATOR) ? { fill: ACCENT_INDICATOR_FG } : undefined
}

/*********************************************************
 * tokenStylesForIntent
 *
 * @description
 * Build the CSS-vars override map for an intent (foreground + background)
 * for a given interaction state.
 ********************************************************/
export function tokenStylesForIntent (intent: TIntent, role: TBgFgRole = BG_FG_ROLE.DEFAULT): Record<string, string> {
    return {
        'background-color': intentBgExpr(intent, role),
        color: intentFgExpr(intent, role),
    }
}

/*********************************************************
 * rawBgExprWithState
 *
 * @description
 * Derive a state-aware bg from a raw CSS color value (hex/rgb/etc.) via
 * `color-mix`. Used in the legacy raw-color path so consumers passing
 * `bgColor="#abcdef"` still get a hover/active darken (matches the
 * intent path's behaviour, just without the token cascade).
 ********************************************************/
export function rawBgExprWithState (raw: string, role: TBgFgRole): string {
    if (role === 'default') return raw
    const pct = role === 'hover' ? COLOR_HOVER_MIX_PCT : COLOR_ACTIVE_MIX_PCT
    return `color-mix(in srgb, ${raw}, black ${pct}%)`
}

/*********************************************************
 * surfaceBackgroundFor
 *
 * @description
 * Resolve the background a colour prop paints on a surface: the intent's
 * default background token, the raw CSS colour, or `undefined`.
 *
 * @param value Intent or CSS color.
 * @returns The background value, or `undefined`.
 ********************************************************/
export function surfaceBackgroundFor (value?: string | null): string | undefined {
    if (!value) return undefined
    if (isIntent(value as TIntent)) return tokenStylesForIntent(value as TIntent, BG_FG_ROLE.DEFAULT)['background-color']
    return isCssColor(value) ? value : undefined
}

/*********************************************************
 * tokenForegroundForIntent
 *
 * @description
 * Resolve the **foreground-only** colour for an intent — the token used
 * when the consumer says `color="primary"` and expects the *text itself*
 * to be primary-coloured (no surface implied).
 *
 * @description
 * This is NOT the same as `tokenStylesForIntent(...).color`:
 *   - That one returns the WCAG-contrasted text colour to put ON TOP of
 *     the matching `bg` token (typically white on a dark surface).
 *   - This helper returns the `fgSubtle` rung — a darker shade of the
 *     intent itself, designed for "coloured text on a light surface".
 *
 * @description
 * Falls back gracefully on intents without a `fgSubtle` rung
 * (`secondary`, `ghost`, `neutral`).
 ********************************************************/
export function tokenForegroundForIntent (intent: TIntent): string {
    if (intent === 'neutral' || intent === 'secondary') {
        // No fgSubtle — `fg` is already a dark neutral text colour.
        return 'var(--origam-color__action--secondary---fg)'
    }
    if (intent === 'ghost') {
        // ghost.fg is already primary.600 — the intent's own colour.
        return 'var(--origam-color__action--ghost---fg)'
    }
    if (intent === 'success' || intent === 'warning' || intent === 'danger' || intent === 'info') {
        return `var(--origam-color__feedback--${intent}---fgSubtle)`
    }
    // primary / accent → action.{intent}.fgSubtle (the intent's own hue, dark enough for text)
    return `var(--origam-color__action--${intent}---fgSubtle)`
}

/*********************************************************
 * tonalTokensForIntent
 *
 * @description
 * Tonal color tokens of an intent, or `null` for `secondary`,
 * `neutral` and `ghost`.
 *
 * @param intent Intent to look up.
 * @returns Its tonal tokens, or `null`.
 *
 * @remarks
 * Those intents have no `bgSubtle` token.
 ********************************************************/
export function tonalTokensForIntent (intent: TIntent): ITonalTokens | null {
    return TONAL_TOKENS[intent] ?? null
}

// ── Legacy raw-color deprecation warning ────────────────────────────────────
// Tracks once-per-(prop, value) so the noisy warning doesn't spam the console.
// Module-scope state is acceptable here because the cache is purely
// runtime book-keeping, not a re-configurable constant.

const _warnedColorKeys = new Set<string>()

/*********************************************************
 * warnLegacyColor
 *
 * @description
 * Warn (once per prop / value) that the consumer passed a raw CSS color
 * to a prop where the design system expects a `TIntent`. Raw color
 * support is deprecated and will be removed in v3.0.0.
 *
 * @description
 * Dev-only (`import.meta.env.DEV`, same gate as `warnUnsupportedProp`), so
 * the message is tree-shaken from production bundles. `var(--x)` and
 * `color-mix(...)` are NOT raw colors: they are the migration path the DS
 * recommends (token reference / derived from tokens) and are rendered
 * through the custom-value channel without any warning.
 ********************************************************/
export function warnLegacyColor (
    kind: 'color' | 'bgColor',
    value: string,
): void {
    if (!import.meta.env?.DEV) return
    if (typeof console === 'undefined') return
    if (/^\s*(?:var|color-mix)\(/i.test(value)) return
    const key = `${kind}::${value}`
    if (_warnedColorKeys.has(key)) return
    _warnedColorKeys.add(key)
    console.warn(
        `[origam] received a raw color for prop "${kind}" (value: ${value}). ` +
        `Pass a TIntent ('primary' | 'success' | 'warning' | 'danger' | 'info' | 'secondary' | 'accent' | 'ghost' | 'neutral') ` +
        `or use a :style binding for one-off custom colors. Raw color support is deprecated and will be removed in v3.0.0.`
    )
}

// ── Deprecated prop-name alias warning ──────────────────────────────────────
// Same once-per-key cache strategy as `warnLegacyColor` above, but for a
// prop that got RENAMED (not a raw-value deprecation). First user: the
// `bgColor` → `accentColor` migration on accent-only components (see
// the Origam roadmap (Obsidian vault) — "Renommer `bgColor` → `accentColor`"). Reused by any future
// prop rename that needs a non-breaking, warn-once alias.

const _warnedDeprecatedPropKeys = new Set<string>()

/*********************************************************
 * warnDeprecatedProp
 *
 * @description
 * Warn (once per component / old-prop) that the consumer passed a
 * deprecated prop name where the design system now expects the renamed
 * one. The deprecated prop keeps working (alias) until the removal
 * version.
 *
 * @param component Component name shown in the warning.
 * @param oldProp Deprecated prop name.
 * @param newProp Replacement prop name.
 * @param removalVersion Version that removes the old prop.
 * @returns Nothing; logs the warning once.
 ********************************************************/
export function warnDeprecatedProp (
    component: string,
    oldProp: string,
    newProp: string,
    removalVersion = 'v3.0.0',
): void {
    if (typeof console === 'undefined') return
    const key = `${component}::${oldProp}->${newProp}`
    if (_warnedDeprecatedPropKeys.has(key)) return
    _warnedDeprecatedPropKeys.add(key)
    console.warn(
        `[origam] <${component}> prop "${oldProp}" is deprecated — use "${newProp}" instead. ` +
        `"${oldProp}" keeps working as an alias and will be removed in ${removalVersion}.`
    )
}

// ── Unsupported-prop warning (dev-only) ─────────────────────────────────────
// Same once-per-key cache strategy as `warnLegacyColor` / `warnDeprecatedProp`
// above, but for a prop that IS part of a component's public surface (it's
// declared on the interface, usually inherited from a shared base like
// `IChartBaseProps`) yet has no rendering effect on that particular
// component — the prop is neither wired to a fake behaviour (nothing to
// invent) nor removed (would break existing consumers). First use case:
// `colorScheme` (a rotating discrete palette) on chart types whose colour
// model is binary or a continuous gradient (`OrigamChartBullet`,
// `OrigamChartCandlestick`, `OrigamChartHeatmap`, `OrigamChartMap` — #426).
//
// Gated on `import.meta.env.DEV` (mirrors `useIconAccessibility`'s dev-time
// a11y warning) — unlike the two warnings above, this one must stay silent
// in production builds per the #426 decision.

const _warnedUnsupportedPropKeys = new Set<string>()

/*********************************************************
 * warnUnsupportedProp
 *
 * @description
 * Warn (once per component / prop, dev builds only) that a prop was passed
 * but has no effect on this particular component. `reason` should name the
 * mechanism that makes the prop inapplicable (e.g. "binary colour model via
 * bullishColor/bearishColor").
 *
 * @param component Component name shown in the warning.
 * @param prop Prop with no effect.
 * @param reason Why it has no effect.
 * @returns Nothing; logs the warning once.
 ********************************************************/
export function warnUnsupportedProp (
    component: string,
    prop: string,
    reason: string,
): void {
    if (typeof console === 'undefined') return
    if (!import.meta.env?.DEV) return
    const key = `${component}::${prop}`
    if (_warnedUnsupportedPropKeys.has(key)) return
    _warnedUnsupportedPropKeys.add(key)
    console.warn(
        `[origam] <${component}> prop "${prop}" has no effect on this component: ${reason}`
    )
}


