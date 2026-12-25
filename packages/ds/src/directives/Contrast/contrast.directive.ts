import type { Directive, DirectiveBinding } from 'vue'

import type { IContrastBatch, IContrastOptions, IContrastScheduled } from '../../interfaces/Commons/commons.interface'

/**
 * Module-level contrast config, set once by `createOrigam({ contrast })`.
 * The directive reads it synchronously (directives run outside `setup`, so
 * they can't `inject`). Defaults to enabled at the WCAG AA 4.5:1 ratio.
 */
let config: Required<IContrastOptions> = {
    enabled: true,
    threshold: 4.5
}

export function setContrastConfig (value: boolean | IContrastOptions | undefined): void {
    if (value === undefined) return
    if (typeof value === 'boolean') {
        config = { enabled: value, threshold: config.threshold }
        return
    }
    config = {
        enabled: value.enabled ?? true,
        threshold: value.threshold ?? 4.5
    }
}

let normCtx: CanvasRenderingContext2D | null | undefined

/**
 * Convert the modern `color(srgb r g b [/ a])` function (0–1 channels) to a
 * legacy `rgb()/rgba()` string. Chromium keeps `color(srgb …)` verbatim even
 * through a canvas round-trip, and `getContrast`/`parseColor` can't read it —
 * design tokens resolve to exactly this form in several themes.
 */
function srgbToRgb (color: string): string | null {
    const m = /color\(\s*srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+))?\s*\)/i.exec(color)
    if (!m) return null
    const ch = (v: string) => Math.round(Math.min(1, Math.max(0, parseFloat(v))) * 255)
    const r = ch(m[1]), g = ch(m[2]), b = ch(m[3])
    const a = m[4] !== undefined ? parseFloat(m[4]) : 1
    return a < 1 ? `rgba(${r}, ${g}, ${b}, ${a})` : `rgb(${r}, ${g}, ${b})`
}

/*********************************************************
 * oklabToRgb
 *
 * @description
 * Convert `oklab(L a b [/ α])` / `oklch(L C h [/ α])` to a legacy `rgb()/rgba()`
 * string (Björn Ottosson's matrices, sRGB-gamut clamped). Chromium reports an
 * element's `background-color` in this form mid-transition (and at hydration,
 * #1131), and neither `canvas.fillStyle` nor `rgbaParts` can read it. A
 * component the parser does not understand (`none`, unknown angle unit) returns
 * null so the caller abstains.
 ********************************************************/
function oklabToRgb (color: string): string | null {
    const m = /^(oklab|oklch)\(\s*([^\s/)]+)\s+([^\s/)]+)\s+([^\s/)]+)(?:\s*\/\s*([^\s)]+))?\s*\)$/i.exec(color.trim())
    if (!m) return null
    const num = (v: string, pct: number): number => {
        if (/^-?[\d.]+(?:e-?\d+)?%$/i.test(v)) return parseFloat(v) / 100 * pct
        return /^-?[\d.]+(?:e-?\d+)?(?:deg)?$/i.test(v) ? parseFloat(v) : NaN
    }
    const L = num(m[2], 1)
    let a = num(m[3], 0.4)
    let b = num(m[4], 0.4)
    const alpha = m[5] === undefined ? 1 : num(m[5], 1)
    if ([L, a, b, alpha].some(Number.isNaN)) return null
    if (m[1].toLowerCase() === 'oklch') {
        const h = b * Math.PI / 180
        b = a * Math.sin(h)
        a = a * Math.cos(h)
    }
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
    const mm = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
    const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
    const enc = (c: number): number => {
        const v = Math.min(1, Math.max(0, c))
        return Math.round((v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055) * 255)
    }
    const r = enc(4.0767416621 * l - 3.3077115913 * mm + 0.2309699292 * s)
    const g = enc(-1.2684380046 * l + 2.6097574011 * mm - 0.3413193965 * s)
    const bl = enc(-0.0041960863 * l - 0.7034186147 * mm + 1.707614701 * s)
    const al = Math.min(1, Math.max(0, alpha))
    return al < 1 ? `rgba(${r}, ${g}, ${bl}, ${al})` : `rgb(${r}, ${g}, ${bl})`
}

/*********************************************************
 * hexToRgb
 *
 * @description
 * Convert a `#rgb` / `#rgba` / `#rrggbb` / `#rrggbbaa` hex string to
 * `rgb()/rgba()`. Chromium's canvas `fillStyle` GETTER re-serialises any
 * OPAQUE colour it is fed to `#rrggbb` — this is the counterpart to
 * `srgbToRgb` that turns that hex back into a form `channelsOf`/`rgbaParts`
 * (which only understand `rgba?\(…\)`) can read. See #869.
 ********************************************************/
function hexToRgb (hex: string): string | null {
    const m = /^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(hex)
    if (!m) return null
    const h = m[1].length <= 4 ? [...m[1]].map(c => c + c).join('') : m[1]
    const r = parseInt(h.slice(0, 2), 16)
    const g = parseInt(h.slice(2, 4), 16)
    const b = parseInt(h.slice(4, 6), 16)
    if (h.length === 8) {
        const a = parseInt(h.slice(6, 8), 16) / 255
        return a < 1 ? `rgba(${r}, ${g}, ${b}, ${a})` : `rgb(${r}, ${g}, ${b})`
    }
    return `rgb(${r}, ${g}, ${b})`
}

/*********************************************************
 * toRgb
 *
 * @description
 * Normalise any CSS colour string — `color(srgb …)`, `color-mix(…)`, named
 * colours, hsl(), etc. — to a plain `rgb()/rgba()` string the WCAG maths
 * (`rgbaParts`, `channelsOf`) can parse. NEVER returns hex: see #869.
 ********************************************************/
function toRgb (color: string | null | undefined): string | null {
    if (!color) return null

    const direct = srgbToRgb(color) ?? oklabToRgb(color)
    if (direct) return direct

    /*********************************************************
     * Skip the canvas round-trip when already exploitable (#869)
     *
     * @description
     * `getComputedStyle` already resolves the vast majority of colours to
     * `rgb()/rgba()` — the form every call site here needs. Chromium's
     * `fillStyle` GETTER re-serialises any OPAQUE colour to `#rrggbb`, which
     * turned an already exploitable value into a dead one for no reason.
     * This was the FIRST of two independent ruptures that made
     * `v-contrast` silently inert whenever fg AND bg were both opaque —
     * the DS's default look on every one of the 30 components wiring it.
     ********************************************************/
    if (/^rgba?\(/i.test(color)) return color

    if (typeof document === 'undefined') return color
    if (normCtx === undefined) normCtx = document.createElement('canvas').getContext('2d')
    if (!normCtx) return color

    /*********************************************************
     * Canvas fallback (named colours, hsl(), color-mix(), …)
     *
     * @description
     * Canvas resolves named / hsl / color-mix; it may still emit
     * `color(srgb …)` for wide-gamut inputs, so feed the result back
     * through `srgbToRgb`. It also re-serialises any OPAQUE result to hex,
     * so feed that through `hexToRgb` too (#869 — the SECOND rupture:
     * `channelsOf`'s digit-only regex cannot read hex). Only a shape
     * neither recognises falls through as-is.
     ********************************************************/
    normCtx.fillStyle = '#000'
    normCtx.fillStyle = color
    const onBlack = normCtx.fillStyle
    normCtx.fillStyle = '#fff'
    normCtx.fillStyle = color
    const onWhite = normCtx.fillStyle

    if (onBlack !== onWhite) return null
    return srgbToRgb(onBlack) ?? hexToRgb(onBlack) ?? onBlack
}

type TRgba = { r: number; g: number; b: number; a: number }

function rgbaParts (rgb: string | null): TRgba | null {
    if (!rgb) return null
    const m = /rgba?\(([^)]+)\)/i.exec(rgb)
    if (!m) return null
    const p = m[1].split(',').map(s => parseFloat(s.trim()))
    if (p.length < 3 || p.slice(0, 3).some(Number.isNaN)) return null
    return { r: p[0], g: p[1], b: p[2], a: p[3] == null || Number.isNaN(p[3]) ? 1 : p[3] }
}

/** Alpha-composite `top` over an opaque `bottom` (source-over). */
function over (top: TRgba, bottom: TRgba): TRgba {
    const a = top.a
    return {
        r: top.r * a + bottom.r * (1 - a),
        g: top.g * a + bottom.g * (1 - a),
        b: top.b * a + bottom.b * (1 - a),
        a: 1
    }
}

/**
 * Resolve the EFFECTIVE background a text element sits on. Walks up
 * collecting every painted layer (skipping fully transparent ones) until
 * it reaches an opaque base, then alpha-composites the translucent layers
 * back down. This makes a translucent state tint (e.g. a hover / selected
 * overlay at 8 % alpha) measure against the real surface beneath it instead
 * of being mistaken for an opaque colour — the bug that forced white text
 * onto a light fill. Returns a normalised opaque rgb string, or null when a
 * background IMAGE (gradient, picture) is met first: it paints above the
 * colour and cannot be measured, so the directive abstains. It abstains the
 * same way on a `background-color` it cannot convert to sRGB (#1131): skipping
 * that layer would measure the one beneath it and force black / white against
 * the wrong surface.
 */
/*********************************************************
 * mustAbstain
 *
 * @description
 * True when a layer's paint cannot be measured: a background image, or a
 * non-empty, non-transparent `background-color` that did not parse to sRGB.
 ********************************************************/
function mustAbstain (style: CSSStyleDeclaration, parts: TRgba | null): boolean {
    if (style.backgroundImage && style.backgroundImage !== 'none') return true
    return !parts && !!style.backgroundColor && style.backgroundColor !== 'transparent'
}

/*********************************************************
 * styleOf
 *
 * @description
 * `getComputedStyle` handle of a node, shared across a flush (#1638): the
 * handle is live, so one call per node answers every later read of the frame
 * instead of one call per element x ancestor.
 ********************************************************/
function styleOf (node: Element, batch?: IContrastBatch): CSSStyleDeclaration {
    let style = batch?.styles.get(node)
    if (!style) {
        style = getComputedStyle(node)
        batch?.styles.set(node, style)
    }
    return style
}

/*********************************************************
 * paintedBackgroundOf
 *
 * @description
 * Unrounded opaque background a node's text sits on: the node's own layer
 * composited over what its parent resolves to. Same sequential `over` as the
 * layer-by-layer walk it replaces, so the result is identical; the parent's
 * answer is memoised per flush, which is what stops the cost growing with
 * element count (#1638). `false` = abstain, `null` = nothing painted.
 ********************************************************/
function paintedBackgroundOf (node: HTMLElement | null, batch?: IContrastBatch): TRgba | null | false {
    if (!node) return null

    const memo = batch?.backgrounds.get(node)
    if (memo !== undefined) return memo

    const style = styleOf(node, batch)
    const parts = rgbaParts(toRgb(style.backgroundColor))
    let result: TRgba | null | false

    if (mustAbstain(style, parts)) result = false
    else if (!parts || parts.a <= 0) result = paintedBackgroundOf(node.parentElement, batch)
    else if (parts.a >= 1) result = parts
    else {
        const below = paintedBackgroundOf(node.parentElement, batch)
        result = below === false ? false : over(parts, below ?? { r: 255, g: 255, b: 255, a: 1 })
    }

    batch?.backgrounds.set(node, result)
    return result
}

function resolvePaintedBackground (el: HTMLElement, batch?: IContrastBatch): string | null {
    const acc = paintedBackgroundOf(el, batch)
    if (!acc) return null

    return `rgb(${Math.round(acc.r)}, ${Math.round(acc.g)}, ${Math.round(acc.b)})`
}

function channelsOf (rgb: string | null): [number, number, number] | null {
    if (!rgb) return null
    const p = (rgb.match(/[\d.]+/g) ?? []).map(Number)
    return p.length >= 3 && p.slice(0, 3).every(n => !Number.isNaN(n)) ? [p[0], p[1], p[2]] : null
}

/**
 * Gamma-corrected sRGB relative luminance (WCAG 2.x). The project's
 * `getLuma` is APCA-flavoured and over-rates mid-tones, which made the
 * directive force WHITE onto light intents (danger / warning / success)
 * where it still failed AA — so the maths lives here, exact to the spec.
 */
function relativeLuminance ([r, g, b]: [number, number, number]): number {
    const channel = (c: number): number => {
        const s = c / 255

        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
    }

    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

function wcagRatio (a: [number, number, number], b: [number, number, number]): number {
    const la = relativeLuminance(a)
    const lb = relativeLuminance(b)

    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}

const ACCENT_FILL_CLASS = 'origam--bg-accent'
const WHITE: [number, number, number] = [255, 255, 255]
const BLACK: [number, number, number] = [0, 0, 0]

/*********************************************************
 * write
 *
 * @description
 * Inside a flush the DOM writes wait until every element has been measured
 * (#1638): a write between two measures dirties style, and the next read then
 * pays a recalculation per element. Outside a flush it applies at once.
 ********************************************************/
function write (apply: () => void, batch?: IContrastBatch): void {
    if (batch) batch.writes.push(apply)
    else apply()
}

function enforceContrast (el: HTMLElement, enabled: boolean, batch?: IContrastBatch): void {
    // The directive's own per-binding override flag prevents the `updated`
    // hook from re-processing the colour we just forced.
    const wasFixed = el.dataset.origamContrastFixed === 'true'
    write(() => { delete el.dataset.origamContrastFixed }, batch)

    if (!enabled || typeof window === 'undefined') {
        /*********************************************************
         * Opt-out (#1097)
         *
         * @description
         * A Btn that becomes disabled opts out: drop the colour we forced.
         ********************************************************/
        if (wasFixed) write(() => el.style.removeProperty('color'), batch)
        return
    }

    // The consumer EXPLICITLY chose a foreground colour (`color="danger"`,
    // etc.) — respect it. Auto-contrast must never override an intentional
    // colour, only fix legibility when no colour was asked for. Components
    // with a controllable `color` prop set `data-origam-color-locked` when it
    // is provided.
    if (el.dataset.origamColorLocked === 'true') return

    // NOTE: we do NOT clear our previous override here. Vue re-applies the
    // consumer's colour via `el.style.color = …` on every patch (which strips
    // our `!important`), so by the time this runs in rAF the element already
    // reflects the real, current colour — we just re-measure and re-fix.

    const bg = channelsOf(resolvePaintedBackground(el, batch))
    if (!bg) return

    const fg = channelsOf(toRgb(styleOf(el, batch).color))
    if (!fg) return

    const ratio = wcagRatio(fg, bg)
    if (ratio >= config.threshold) return

    // Force the black / white that maximises the WCAG ratio against the
    // surface — white only wins on dark fills, black wins on light ones.
    const better = el.classList.contains(ACCENT_FILL_CLASS)
        ? 'var(--origam-color__action--accent---fg)'
        : wcagRatio(WHITE, bg) >= wcagRatio(BLACK, bg) ? '#fff' : '#000'
    write(() => {
        el.style.setProperty('color', better, 'important')
        el.dataset.origamContrastFixed = 'true'
    }, batch)


    /*********************************************************
     * Dev-only diagnostic (#1092)
     *
     * @description
     * The CORRECTION above stays active in production. The log is for the
     * developer who should fix the token pair; a visitor gains nothing from it
     * and it filled the console of every production page.
     *
     * @description
     * The DEV flag is statically replaced by the consumer's bundler, so the
     * whole branch (message included) is dropped from a production build.
     ********************************************************/
    if (import.meta.env?.DEV) {
        console.warn(
            `[origam] Low text contrast (${ratio.toFixed(2)}:1 < ${config.threshold}:1): ` +
            `text rgb(${fg.join(', ')}) on background rgb(${bg.join(', ')}). ` +
            `Overriding text colour to ${better} for legibility. ` +
            `Disable with createOrigam({ contrast: false }).`,
            el
        )
    }
}

/*********************************************************
 * schedule — ONE measure, taken once the surface has stopped moving
 *
 * @description
 * Components animate their surface (`transition: background-color …`), so a
 * read taken while a transition runs sees a transient colour: it either bails
 * on a transient high contrast (the settled low-contrast state is then never
 * fixed) or "fixes" a transient low one. The previous implementation measured
 * twice, on the next frame and after a fixed 250 ms. 250 ms is not a property
 * of the page: the Btn transition is 280 ms, so the second read still landed
 * mid-transition (measured, #1092: two warnings per button, the second one
 * against `rgb(125, 60, 237)` on a fill that settles at `rgb(124, 58, 237)`).
 *
 * Now: wait for the next frame (the style change is applied then), force the
 * style recalculation that STARTS any transition, ask the browser which
 * colour transitions are really running on the element and its ancestors
 * (the painted background is resolved up the tree), and measure once they
 * have all settled. No duration is guessed: the Web Animations API reports
 * the transitions that actually exist, delay and interruption included.
 *
 * Browsers without `getAnimations` fall back to a timer DERIVED from the
 * computed `transition-duration` + `transition-delay` — still the real
 * duration, never a constant.
 *
 * @description
 * `declaredTransitionMs`: longest `duration + delay` (ms) declared along the
 * ancestor chain. `runningColorTransitions`: colour transitions currently
 * running on `el` or any ancestor.
 *
 * @description
 * In `settleThenEnforce`, reading `getComputedStyle(el).color` forces the
 * style recalculation that creates the transitions this frame's change
 * triggered — without it `getAnimations()` would still be empty. `allSettled`
 * is used because a transition cancelled by a retarget rejects its `finished`
 * promise; either way the next pass re-checks.
 ********************************************************/
const MAX_SETTLE_PASSES = 4
const COLOR_TRANSITION_PROPERTIES = new Set(['color', 'background-color'])

function declaredTransitionMs (el: HTMLElement): number {
    const toMs = (value: string): number => {
        const n = parseFloat(value)
        if (Number.isNaN(n)) return 0
        return value.trim().endsWith('ms') ? n : n * 1000
    }
    let longest = 0

    for (let node: HTMLElement | null = el; node; node = node.parentElement) {
        const style = getComputedStyle(node)
        const durations = style.transitionDuration.split(',')
        const delays = style.transitionDelay.split(',')

        durations.forEach((duration, i) => {
            longest = Math.max(longest, toMs(duration) + toMs(delays[i % delays.length] ?? '0'))
        })
    }

    return longest
}

/*********************************************************
 * colorTransitionsByTarget
 *
 * @description
 * ONE `document.getAnimations()` per flush instead of one `getAnimations()` per
 * element x ancestor (#1638). Built after the first style recalculation of the
 * flush, which starts the pending transitions; the flush's writes come last, so
 * none of them can start one mid-flush.
 ********************************************************/
function colorTransitionsByTarget (batch: IContrastBatch): Map<Element, Animation[]> {
    if (batch.transitions) return batch.transitions

    const byTarget = new Map<Element, Animation[]>()

    for (const animation of document.getAnimations()) {
        const property = (animation as Animation & { transitionProperty?: string }).transitionProperty
        const target = (animation.effect as KeyframeEffect | null)?.target
        if (!target || !property || !COLOR_TRANSITION_PROPERTIES.has(property) || animation.playState === 'finished') continue

        byTarget.set(target, [...(byTarget.get(target) ?? []), animation])
    }

    batch.transitions = byTarget
    return byTarget
}

function runningColorTransitions (el: HTMLElement, batch?: IContrastBatch): Animation[] {
    const found: Animation[] = []
    const byTarget = batch ? colorTransitionsByTarget(batch) : null

    for (let node: HTMLElement | null = el; node; node = node.parentElement) {
        if (byTarget) {
            found.push(...(byTarget.get(node) ?? []))
            continue
        }

        for (const animation of node.getAnimations()) {
            const property = (animation as Animation & { transitionProperty?: string }).transitionProperty
            if (property && COLOR_TRANSITION_PROPERTIES.has(property) && animation.playState !== 'finished') {
                found.push(animation)
            }
        }
    }

    return found
}

/*********************************************************
 * forceStyleRecalc
 *
 * @description
 * Reading a computed property makes the browser apply the pending style
 * change, which is what STARTS the transitions that change triggered —
 * without it `getAnimations()` would still be empty. The colour is returned
 * (and checked by the caller) rather than discarded: an empty value means the
 * element is detached or not rendered, so there is nothing to measure.
 ********************************************************/
function forceStyleRecalc (el: HTMLElement, batch?: IContrastBatch): string {
    return styleOf(el, batch).color
}

function settleThenEnforce (el: HTMLElement, enabled: boolean, pending: IContrastScheduled, pass = 0, batch?: IContrastBatch): void {
    if (pending.cancelled) return

    if (!forceStyleRecalc(el, batch)) return

    if (typeof el.getAnimations === 'function') {
        const running = pass < MAX_SETTLE_PASSES ? runningColorTransitions(el, batch) : []

        if (running.length) {
            Promise.allSettled(running.map((animation) => animation.finished))
                .then(() => settleThenEnforce(el, enabled, pending, pass + 1))
            return
        }

        enforceContrast(el, enabled, batch)
        return
    }

    const wait = declaredTransitionMs(el)

    if (wait > 0 && pass === 0 && typeof setTimeout !== 'undefined') {
        pending.timeout = setTimeout(() => settleThenEnforce(el, enabled, pending, 1), wait) as unknown as number
        return
    }

    enforceContrast(el, enabled, batch)
}

/*********************************************************
 * cancelScheduled
 *
 * @description
 * Cancel whatever `schedule()` previously queued for `el`, if anything.
 * Called both before scheduling a new one (so `updated` never accumulates
 * work) and from `unmounted` (so nothing survives the component's death).
 * The frame is shared by the whole flush (see `schedule`): the element's entry
 * leaves the queue, and the frame is cancelled only with its last element.
 ********************************************************/
function cancelScheduled (el: HTMLElement): void {
    const pending = el._contrastTimers
    if (!pending) return

    pending.cancelled = true

    if (pending.timeout !== undefined && typeof clearTimeout !== 'undefined') {
        clearTimeout(pending.timeout)
    }

    if (queue.delete(el) && !queue.size && frame !== undefined && typeof cancelAnimationFrame !== 'undefined') {
        cancelAnimationFrame(frame)
        frame = undefined
    }

    delete el._contrastTimers
}

/*********************************************************
 * schedule — ONE animation frame for every element mounted in it (#1638)
 *
 * @description
 * An element used to request its own frame and measure alone, so a page of
 * 1 000 cards paid 1 000 times for the same ancestors' styles. Elements now
 * queue into one frame whose flush shares an `IContrastBatch`: each node's
 * computed style is read once and each painted background resolved once, so the
 * cost follows the number of DISTINCT nodes touched, not elements x depth.
 * Measures run in queue order (mount order) and their DOM writes are applied
 * together afterwards: a child still measures before its parent's fix lands,
 * and no read pays for a write dirtying style in between.
 ********************************************************/
const queue = new Map<HTMLElement, { enabled: boolean, pending: IContrastScheduled }>()
let frame: number | undefined

function flushQueue (): void {
    const work = [...queue]
    const batch: IContrastBatch = { styles: new Map(), backgrounds: new Map(), writes: [] }

    queue.clear()
    frame = undefined

    for (const [el, { enabled, pending }] of work) {
        settleThenEnforce(el, enabled, pending, 0, batch)
    }

    for (const apply of batch.writes) apply()
}

function schedule (el: HTMLElement, enabled: boolean): void {
    cancelScheduled(el)

    const pending: IContrastScheduled = {}

    if (typeof requestAnimationFrame !== 'undefined') {
        queue.set(el, { enabled, pending })
        frame ??= requestAnimationFrame(flushQueue)
    }

    el._contrastTimers = pending
}

/**
 * `v-contrast` — guards an element's text legibility at runtime.
 *
 * After the browser has resolved the design-token CSS variables, it measures
 * the element's text colour against its painted background. When the WCAG
 * ratio falls below the configured threshold it forces the better of
 * black / white text (in every build) and, in dev only, logs a one-line warning explaining the swap. Toggle
 * globally via `createOrigam({ contrast: false })`, or per-element with
 * `v-contrast="false"`.
 */
const vContrast: Directive<HTMLElement, boolean | undefined> = {
    mounted (el: HTMLElement, binding: DirectiveBinding<boolean | undefined>) {
        schedule(el, config.enabled && binding.value !== false)
    },
    updated (el: HTMLElement, binding: DirectiveBinding<boolean | undefined>) {
        schedule(el, config.enabled && binding.value !== false)
    },
    unmounted (el: HTMLElement) {
        cancelScheduled(el)
    }
}

export default vContrast
