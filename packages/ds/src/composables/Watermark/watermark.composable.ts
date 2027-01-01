import {
    computed,
    type ComputedRef,
    getCurrentScope,
    isRef,
    type MaybeRefOrGetter,
    onScopeDispose,
    toValue
} from 'vue'

import {
    WATERMARK_DATA_ATTR,
    WATERMARK_DEFAULT_ANGLE_DEG,
    WATERMARK_DEFAULT_COLOR,
    WATERMARK_DEFAULT_FONT_FAMILY,
    WATERMARK_DEFAULT_FONT_SIZE_PX,
    WATERMARK_DEFAULT_FONT_WEIGHT,
    WATERMARK_DEFAULT_GAP_PX,
    WATERMARK_DEFAULT_OPACITY,
    WATERMARK_DEFAULT_POINTER_EVENTS,
    WATERMARK_DEFAULT_Z_INDEX,
    WATERMARK_MIN_FONT_SIZE_PX,
    WATERMARK_MIN_IMAGE_SIZE_PX
} from '../../consts/Watermark/watermark.const'

import type { IUseWatermarkOptions, IWatermarkResolvedOptions } from '../../interfaces/Watermark/watermark.interface'

/*********************************************************
 * escapeXml
 *
 * @description
 * ⛔ The text comes from the consumer and goes into an SVG data URL. Without
 * escaping, it could close the `<text>` tag and inject markup.
 ********************************************************/
function escapeXml (raw: string): string {
    return raw
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;')
}

/*********************************************************
 * buildPatternUrl
 *
 * @description
 * A square tile with one rotated glyph in its centre, as an SVG data URL. The
 * layer repeats it with `background-repeat`.
 ********************************************************/
function buildPatternUrl (options: IWatermarkResolvedOptions): string {
    const tile = options.gap + Math.max(options.fontSize, WATERMARK_MIN_FONT_SIZE_PX)
    const cx = tile / 2
    const cy = tile / 2
    const opacityAttr = `opacity="${options.opacity}"`

    let glyph: string
    if (options.image) {
        const safeHref = escapeXml(options.image)
        const imgSize = Math.max(options.fontSize, WATERMARK_MIN_IMAGE_SIZE_PX)
        glyph = `<image href="${safeHref}" x="${cx - imgSize / 2}" y="${cy - imgSize / 2}" width="${imgSize}" height="${imgSize}" preserveAspectRatio="xMidYMid meet" ${opacityAttr}/>`
    } else {
        const safeText = escapeXml(options.text)
        const safeFamily = escapeXml(options.fontFamily)
        const safeWeight = escapeXml(String(options.fontWeight))
        glyph = (
            `<text x="${cx}" y="${cy}" ` +
            `text-anchor="middle" dominant-baseline="middle" ` +
            `fill="#000" ` +
            `font-size="${options.fontSize}" ` +
            `font-family="${safeFamily}" ` +
            `font-weight="${safeWeight}" ` +
            `${opacityAttr}>${safeText}</text>`
        )
    }

    const svg = (
        `<svg xmlns="http://www.w3.org/2000/svg" ` +
        `width="${tile}" height="${tile}" viewBox="0 0 ${tile} ${tile}">` +
        `<g transform="rotate(${options.angle} ${cx} ${cy})">${glyph}</g>` +
        `</svg>`
    )

    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

/*********************************************************
 * Paint declarations of the layer
 *
 * @description
 * A colour baked into a data-URI cannot follow a token or `currentColor`,
 * so the text glyph is a `mask-image` and the colour a `background-color` (#1842).
 * An image watermark keeps its own pixels, so it stays a `background-image`.
 ********************************************************/
function paintStyles (options: IWatermarkResolvedOptions, pattern: string): Record<string, string> {
    return options.image
        ? { backgroundImage: pattern }
        : { maskImage: pattern, backgroundColor: options.color }
}

/*********************************************************
 * resolveOptions
 *
 * @description
 * Fills every default, so the component never has to do it a second time.
 ********************************************************/
function resolveOptions (raw: IUseWatermarkOptions | undefined): IWatermarkResolvedOptions {
    const opts = raw ?? {}
    return {
        text: opts.text ?? '',
        image: opts.image ?? '',
        opacity: typeof opts.opacity === 'number' ? opts.opacity : WATERMARK_DEFAULT_OPACITY,
        angle: typeof opts.angle === 'number' ? opts.angle : WATERMARK_DEFAULT_ANGLE_DEG,
        gap: typeof opts.gap === 'number' ? opts.gap : WATERMARK_DEFAULT_GAP_PX,
        fontSize: typeof opts.fontSize === 'number' ? opts.fontSize : WATERMARK_DEFAULT_FONT_SIZE_PX,
        fontFamily: opts.fontFamily ?? WATERMARK_DEFAULT_FONT_FAMILY,
        color: opts.color ?? WATERMARK_DEFAULT_COLOR,
        fontWeight: opts.fontWeight ?? WATERMARK_DEFAULT_FONT_WEIGHT,
        pointerEvents: opts.pointerEvents ?? WATERMARK_DEFAULT_POINTER_EVENTS,
        zIndex: typeof opts.zIndex === 'number' ? opts.zIndex : WATERMARK_DEFAULT_Z_INDEX
    }
}

/*********************************************************
 * applyLayerStyles
 *
 * @description
 * Shared by `install()` and by the anti-tamper path.
 ********************************************************/
function applyLayerStyles (layer: HTMLElement, options: IWatermarkResolvedOptions, pattern: string): void {
    layer.style.position = 'absolute'
    layer.style.top = '0'
    layer.style.right = '0'
    layer.style.bottom = '0'
    layer.style.left = '0'
    Object.assign(layer.style, paintStyles(options, pattern))
    layer.style.backgroundRepeat = 'repeat'
    layer.style.pointerEvents = options.pointerEvents
    layer.style.zIndex = String(options.zIndex)
    layer.style.userSelect = 'none'
    layer.setAttribute('aria-hidden', 'true')
    layer.setAttribute(WATERMARK_DATA_ATTR, '')
}

/**
 * Headless watermark composable. Returns the data-URL pattern (for
 * consumers who want to bind it manually via `:style`) plus
 * `install()` / `uninstall()` helpers for programmatic use without
 * mounting `<OrigamWatermark>`.
 *
 * The composable is SSR-safe — pure-string SVG construction, no DOM
 * access. `install()` short-circuits when `document` is undefined.
 *
 * @example
 * ```ts
 * const { patternUrl, install, uninstall } = useWatermark({
 *     text: 'CONFIDENTIAL — john.doe@example.com',
 *     opacity: 0.08,
 *     angle: -30,
 *     gap: 120
 * })
 * onMounted(() => install(document.body))
 * onBeforeUnmount(() => uninstall())
 * ```
 *
 * @example Text watermark on a document container
 * ```vue
 * <script setup lang="ts">
 * import { useWatermark } from 'origam/composables'
 * import { onMounted, onBeforeUnmount, ref } from 'vue'
 *
 * const containerRef = ref<HTMLElement | null>(null)
 *
 * const { install, uninstall } = useWatermark({
 *     text: 'CONFIDENTIAL',
 *     opacity: 0.08,
 *     angle: -30,
 *     gap: 120,
 *     color: '#000000'
 * })
 *
 * onMounted(() => {
 *     if (containerRef.value) install(containerRef.value)
 * })
 *
 * onBeforeUnmount(() => {
 *     uninstall()
 * })
 * </script>
 *
 * <template>
 *   <div ref="containerRef" style="position: relative;">
 *     <slot />
 *   </div>
 * </template>
 * ```
 *
 * @example Reactive options + patternUrl binding
 * ```vue
 * <script setup lang="ts">
 * import { useWatermark } from 'origam/composables'
 * import { ref } from 'vue'
 *
 * const opacity = ref(0.1)
 * const { patternUrl } = useWatermark(() => ({
 *     text: 'DRAFT',
 *     opacity: opacity.value,
 *     angle: -45
 * }))
 * </script>
 *
 * <template>
 *   <div :style="{ backgroundImage: patternUrl, backgroundRepeat: 'repeat' }">
 *     Content
 *   </div>
 * </template>
 * ```
 */
export function useWatermark (
    options: MaybeRefOrGetter<IUseWatermarkOptions> = {}
): {
    patternUrl: ComputedRef<string>
    layerPaint: ComputedRef<Record<string, string>>
    install: (target?: HTMLElement) => HTMLElement | null
    uninstall: () => void
} {
    const resolved: ComputedRef<IWatermarkResolvedOptions> = computed(() => {
        const raw = isRef(options) || typeof options === 'function' ? toValue(options) : options
        return resolveOptions(raw)
    })

    const patternUrl: ComputedRef<string> = computed(() => buildPatternUrl(resolved.value))

    const layerPaint = computed(() => paintStyles(resolved.value, patternUrl.value))

    let layer: HTMLElement | null = null
    let host: HTMLElement | null = null
    let observer: MutationObserver | null = null
    let reinjectScheduled = false

    /*********************************************************
     * reinject
     *
     * @description
     * Called when the layer disappears or its inline style changes. The layer
     * is rebuilt from scratch, which resists any kind of tampering better than
     * comparing properties.
     ********************************************************/
    const reinject = () => {
        if (reinjectScheduled) return
        reinjectScheduled = true
        /*********************************************************
         * One microtask later
         *
         * @description
         * ⛔ The mutation that triggered this must settle first, otherwise both
         * sides keep answering each other.
         ********************************************************/
        Promise.resolve().then(() => {
            reinjectScheduled = false
            if (!host) return
            /*********************************************************
             * Tampered layer
             *
             * @description
             * Removed before a clean one is created.
             ********************************************************/
            if (layer && host.contains(layer)) {
                host.removeChild(layer)
            }
            layer = document.createElement('div')
            applyLayerStyles(layer, resolved.value, patternUrl.value)
            host.appendChild(layer)
        })
    }

    const ensureObserver = () => {
        if (observer || !host) return
        observer = new MutationObserver((mutations) => {
            for (const mutation of mutations) {
                if (mutation.type === 'childList') {
                    let removed = false
                    mutation.removedNodes.forEach((node) => {
                        if (node === layer) removed = true
                    })
                    if (removed) {
                        reinject()
                        return
                    }
                } else if (mutation.type === 'attributes' && mutation.target === layer) {
                    reinject()
                    return
                }
            }
        })
        observer.observe(host, {
            childList: true,
            attributes: true,
            attributeFilter: ['style', 'class', WATERMARK_DATA_ATTR],
            subtree: false
        })
    }

    const install = (target?: HTMLElement): HTMLElement | null => {
        if (typeof document === 'undefined') return null
        host = target ?? document.body
        if (!host) return null

        /*********************************************************
         * Positioning context
         *
         * @description
         * ⛔ A `static` host would let the absolute layer escape to the nearest
         * positioned ancestor. jsdom may return an empty string, which counts
         * as `static`.
         ********************************************************/
        const computedPosition = getComputedStyle(host).position
        if (!computedPosition || computedPosition === 'static') {
            host.style.position = 'relative'
        }

        layer = document.createElement('div')
        applyLayerStyles(layer, resolved.value, patternUrl.value)
        host.appendChild(layer)

        if (resolved.value && (options as IUseWatermarkOptions)?.antiTamper) {
            ensureObserver()
        }

        return layer
    }

    const uninstall = (): void => {
        if (observer) {
            observer.disconnect()
            observer = null
        }
        if (layer && host?.contains(layer)) {
            host.removeChild(layer)
        }
        layer = null
        host = null
    }

    if (getCurrentScope()) {
        onScopeDispose(uninstall)
    }

    return {
        patternUrl,
        layerPaint,
        install,
        uninstall
    }
}
