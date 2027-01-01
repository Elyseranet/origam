import type { ComputedRef } from 'vue'
import { computed } from 'vue'
import type { TColor } from '../../types/Commons/color.type'
import type { TIntent } from '../../types/Commons/intent.type'
import {
    getForeground,
    isCssColor,
    isIntent,
    isParsableColor,
    isUtilityIntent,
    parseColor,
    tokenForegroundForIntent,
    tokenStylesForIntent,
} from '../../utils/Commons/color.util'
import { isGradient, resolveGradient } from '../../utils/Commons/gradient.util'

interface IColorBackground {
    bgDecl: string | null
    /** The intent's matching foreground when the background is an intent — lets `bgColor="primary"` alone auto-pair the right text colour. */
    bgIntentFg: string | null
    /** Foreground auto-contrast skips when a gradient owns the surface (no WCAG pairing against a multi-stop fill). */
    bgIsGradient: boolean
}

/*********************************************************
 * Background resolution
 ********************************************************/
function resolveBackground (background: TColor | undefined): IColorBackground {
    const none: IColorBackground = { bgDecl: null, bgIntentFg: null, bgIsGradient: false }
    if (!background) return none

    /*********************************************************
     * Gradients first
     *
     * @description
     * ⛔ A `linear-gradient(...)` value is neither an intent nor what
     * `isCssColor` accepts: tested later, the consumer's gradient would
     * silently vanish.
     ********************************************************/
    if (isGradient(background)) {
        const grad = resolveGradient(background)
        return grad ? { bgDecl: `background-image: ${grad}`, bgIntentFg: null, bgIsGradient: true } : none
    }
    if (isIntent(background as string)) {
        const m = tokenStylesForIntent(background as TIntent, 'default')
        return { bgDecl: `background-color: ${m['background-color']}`, bgIntentFg: m.color, bgIsGradient: false }
    }
    if (background === 'transparent') {
        return { bgDecl: `background-color: ${background as string}`, bgIntentFg: null, bgIsGradient: false }
    }
    if (typeof background === 'string' && isCssColor(background)) {
        return { bgDecl: `background-color: ${background}`, bgIntentFg: null, bgIsGradient: false }
    }
    return none
}

/*********************************************************
 * resolveTextGradient
 *
 * @description
 * Foreground gradient: the `background-clip: text` triad, with the original
 * text colour hidden.
 ********************************************************/
function resolveTextGradient (text: TColor): { fgDecl: string | null, gradientStyles: string[] } {
    const grad = resolveGradient(text)
    if (!grad) return { fgDecl: null, gradientStyles: [] }
    return {
        fgDecl: 'color: transparent',
        gradientStyles: [`background-image: ${grad}`, 'background-clip: text', '-webkit-background-clip: text']
    }
}

/*********************************************************
 * resolveIntentText
 *
 * @description
 * Text colour of an intent, with the contrast swap when text and background
 * clash.
 ********************************************************/
function resolveIntentText (colors: { background?: TColor, text?: TColor }, bgIntentFg: string | null): string {
    /*********************************************************
     * Same intent on text and background
     *
     * @description
     * With `color="primary" bgColor="primary"` the resting foreground is a
     * shade of the same hue, which is unreadable. The contrast token paired
     * with the background replaces it.
     ********************************************************/
    if (
        bgIntentFg &&
        isIntent(colors.background as string) &&
        colors.text === colors.background
    ) {
        return `color: ${bgIntentFg}`
    }
    return `color: ${tokenForegroundForIntent(colors.text as TIntent)}`
}

/*********************************************************
 * resolveAutoContrast
 *
 * @description
 * Automatic contrast for raw CSS colours. Translucent backgrounds are skipped.
 ********************************************************/
function resolveAutoContrast (background: TColor | undefined): string | null {
    if (
        typeof background === 'string' &&
        background !== 'transparent' &&
        isParsableColor(background)
    ) {
        const parsed = parseColor(background)
        if (parsed.a == null || parsed.a === 1) return `color: ${getForeground(parsed)}`
    }
    return null
}

/*********************************************************
 * Foreground resolution
 *
 * `color` is foreground-only by design: setting `color="primary"`
 * changes the text colour, NOT the surface. The text resolves to
 * the intent's *own* colour (via `fgSubtle`), NOT the white-on-bg pair
 * returned by `tokenStylesForIntent`. For intent-aware surfaces (Btn),
 * use `useColorEffect`, not this legacy composable.
 ********************************************************/
function resolveForeground (
    colors: { background?: TColor, text?: TColor },
    bgDecl: string | null,
    bgIntentFg: string | null,
    bgIsGradient: boolean
): { fgDecl: string | null, gradientStyles: string[] } {
    const { background, text } = colors

    if (text) {
        if (isGradient(text)) return resolveTextGradient(text)
        if (isIntent(text as string)) return { fgDecl: resolveIntentText(colors, bgIntentFg), gradientStyles: [] }
        if (typeof text === 'string' && isCssColor(text)) return { fgDecl: `color: ${text}`, gradientStyles: [] }
        return { fgDecl: null, gradientStyles: [] }
    }
    /*********************************************************
     * Background intent without a text colour
     *
     * @description
     * The text takes the foreground token paired with the intent.
     ********************************************************/
    if (bgIntentFg && !bgIsGradient) return { fgDecl: `color: ${bgIntentFg}`, gradientStyles: [] }
    if (bgDecl && !bgIsGradient) return { fgDecl: resolveAutoContrast(background), gradientStyles: [] }
    return { fgDecl: null, gradientStyles: [] }
}

/*********************************************************
 * useColor
 *
 * @description
 * Legacy bg/text colour resolver (kept for backward compat — used by
 * ~49 components).
 * Base hook of the color family: useBothColor / useTextColor /
 * useBackgroundColor all delegate to this one to avoid duplicating the
 * intent / gradient / legacy-CSS-color resolution logic.
 * `useColorEffect` (hover/active-aware) lives in its own file and does
 * NOT depend on this hook — its role/state derivation is a different
 * algorithm, not a variant of this one.
 ********************************************************/
export function useColor (colors: ComputedRef<{ background?: TColor, text?: TColor }>) {
    /*********************************************************
     * colorClasses
     *
     * @description
     * Exposes the `.origam--bg-*` and `.origam--color-*` utilities when a
     * value resolves to an intent. The matching styles stay populated next to
     * them.
     ********************************************************/
    const colorClasses = computed<string[]>(() => {
        const classes: string[] = []
        /*********************************************************
         * Gradients have no class
         *
         * @description
         * No utility matches a gradient: it lives on the inline channel only.
         ********************************************************/
        if (
            colors.value.background &&
            !isGradient(colors.value.background) &&
            isUtilityIntent(colors.value.background as string)
        ) {
            classes.push(`origam--bg-${colors.value.background as string}`)
        }
        if (
            colors.value.text &&
            !isGradient(colors.value.text) &&
            isUtilityIntent(colors.value.text as string)
        ) {
            classes.push(`origam--color-${colors.value.text as string}`)
        }
        return classes
    })

    const colorStyles = computed(() => {
        const { bgDecl, bgIntentFg, bgIsGradient } = resolveBackground(colors.value.background)
        const { fgDecl, gradientStyles } = resolveForeground(colors.value, bgDecl, bgIntentFg, bgIsGradient)

        /*********************************************************
         * Order of the declarations
         *
         * @description
         * The text gradient goes before the background, so a `bgColor` set
         * with it still owns the surface.
         ********************************************************/
        const styles: string[] = [...gradientStyles]
        if (bgDecl) styles.push(bgDecl)
        if (fgDecl) styles.push(fgDecl)
        return styles
    })

    return {colorClasses, colorStyles}
}
