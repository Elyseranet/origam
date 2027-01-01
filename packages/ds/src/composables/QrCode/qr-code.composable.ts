import qrcode from 'qrcode-generator'
import {
    computed,
    type ComputedRef,
    isRef,
    type MaybeRefOrGetter,
    toValue
} from 'vue'

import {
    QR_CODE_DEFAULT_BACKGROUND,
    QR_CODE_DEFAULT_CORNER_RADIUS,
    QR_CODE_DEFAULT_ECC,
    QR_CODE_DEFAULT_FOREGROUND,
    QR_CODE_DEFAULT_LOGO_BACKGROUND,
    QR_CODE_DEFAULT_LOGO_PADDING,
    QR_CODE_DEFAULT_LOGO_SIZE,
    QR_CODE_DEFAULT_MARGIN,
    QR_CODE_LOGO_PADDING_PX_PER_MODULE,
    QR_CODE_LRU_CAPACITY,
    QR_CODE_OVERLAY_MAX_RATIO
} from '../../consts/QrCode/qr-code.const'

import type { IQrCodeResolvedOptions, IUseQrCodeOptions } from '../../interfaces/QrCode/qr-code.interface'

import type { TQrCodeErrorCorrectionLevel } from '../../types/QrCode/qr-code.type'

/*********************************************************
 * matrixCache
 *
 * @description
 * Encoding costs more than building the SVG, so matrices are reused, up to
 * `QR_CODE_LRU_CAPACITY`.
 ********************************************************/
const matrixCache = new Map<string, boolean[][]>()

/*********************************************************
 * buildMatrix
 *
 * @description
 * The square grid of the payload at this correction level, where `true` is a
 * dark module.
 ********************************************************/
function buildMatrix (value: string, ecc: TQrCodeErrorCorrectionLevel): boolean[][] {
    const cacheKey = `${ecc}::${value}`

    const hit = matrixCache.get(cacheKey)
    if (hit !== undefined) {
        matrixCache.delete(cacheKey)
        matrixCache.set(cacheKey, hit)
        return hit
    }

    /*********************************************************
     * Automatic size
     *
     * @description
     * `0` lets the library pick the smallest matrix that fits. Byte mode is
     * kept: the denser modes only accept restricted characters.
     ********************************************************/
    const qr = qrcode(0, ecc)
    qr.addData(value)
    qr.make()

    const count = qr.getModuleCount()
    const matrix: boolean[][] = []
    for (let row = 0; row < count; row++) {
        const line: boolean[] = []
        for (let col = 0; col < count; col++) {
            line.push(qr.isDark(row, col))
        }
        matrix.push(line)
    }

    matrixCache.set(cacheKey, matrix)
    if (matrixCache.size > QR_CODE_LRU_CAPACITY) {
        const oldest = matrixCache.keys().next().value
        if (oldest !== undefined) {
            matrixCache.delete(oldest)
        }
    }

    return matrix
}

/*********************************************************
 * escapeXmlAttr
 *
 * @description
 * ⛔ Applied to every value the consumer controls, because the SVG string goes
 * into `v-html` without any other sanitising.
 ********************************************************/
function escapeXmlAttr (raw: string): string {
    return raw
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;')
}

/*********************************************************
 * buildSvg
 *
 * @description
 * One `<rect>` of one unit per dark module; the viewBox scales the whole at
 * any size. Separate rects rather than one path let a consumer style a cell
 * with `[data-row][data-col]`.
 ********************************************************/
function buildSvg (
    matrix: boolean[][],
    options: IQrCodeResolvedOptions
): string {
    const count = matrix.length
    const viewSize = count + options.margin * 2
    const fg = escapeXmlAttr(options.foreground)
    const bg = options.background
    const radiusAttr = options.cornerRadius > 0
        ? ` rx="${options.cornerRadius}" ry="${options.cornerRadius}"`
        : ''

    let rects = ''
    for (let row = 0; row < count; row++) {
        for (let col = 0; col < count; col++) {
            if (matrix[row][col]) {
                const x = col + options.margin
                const y = row + options.margin
                rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${fg}"${radiusAttr}/>`
            }
        }
    }

    const backgroundRect = bg && bg !== QR_CODE_DEFAULT_BACKGROUND
        ? `<rect x="0" y="0" width="${viewSize}" height="${viewSize}" fill="${escapeXmlAttr(bg)}"/>`
        : ''

    let logoMarkup = ''
    if (options.logo?.src) {
        const ratio = options.logo.size ?? QR_CODE_DEFAULT_LOGO_SIZE
        const padding = options.logo.padding ?? QR_CODE_DEFAULT_LOGO_PADDING
        const logoBg = options.logo.background
            ?? (bg && bg !== QR_CODE_DEFAULT_BACKGROUND ? bg : QR_CODE_DEFAULT_LOGO_BACKGROUND)

        const logoBoxSize = count * ratio
        const logoX = options.margin + (count - logoBoxSize) / 2
        const logoY = options.margin + (count - logoBoxSize) / 2

        /*********************************************************
         * Logo padding
         *
         * @description
         * Given in pixels while the viewBox counts modules, and the ratio
         * depends on the rendered size. It is therefore an approximation; the
         * `center` slot is the way to an exact padding.
         ********************************************************/
        const paddingUnits = padding / QR_CODE_LOGO_PADDING_PX_PER_MODULE
        const bdX = logoX - paddingUnits
        const bdY = logoY - paddingUnits
        const bdSize = logoBoxSize + paddingUnits * 2

        logoMarkup += `<rect x="${bdX}" y="${bdY}" width="${bdSize}" height="${bdSize}" fill="${escapeXmlAttr(logoBg)}"/>`
        logoMarkup += `<image href="${escapeXmlAttr(options.logo.src)}" x="${logoX}" y="${logoY}" width="${logoBoxSize}" height="${logoBoxSize}" preserveAspectRatio="xMidYMid meet"/>`
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewSize} ${viewSize}" shape-rendering="crispEdges" preserveAspectRatio="xMidYMid meet">${backgroundRect}${rects}${logoMarkup}</svg>`
}

/**
 * Test helper — clears the module-level matrix LRU. Exposed for the
 * unit-test suite and not advertised publicly.
 */
export function __clearQrCodeCache (): void {
    matrixCache.clear()
}

/**
 * Headless QR-code composable. Encodes `value` through
 * `qrcode-generator` (Reed-Solomon + matrix masking handled by the
 * library) and rebuilds an SVG fragment on every reactive change.
 *
 * The composable is SSR-safe — no DOM API is touched, the encoder is
 * pure JS, and the SVG string is suitable for `v-html` on both client
 * and server.
 *
 * @example
 * ```ts
 * const value = ref('https://origam.dev')
 * const { svg, modules, size } = useQrCode(value, {
 *     errorCorrectionLevel: 'M',
 *     foreground: '#000',
 *     background: '#fff'
 * })
 * ```
 *
 * @example Basic reactive QR code
 * ```vue
 * <script setup lang="ts">
 * import { ref } from 'vue'
 * import { useQrCode } from 'origam/composables'
 *
 * const url = ref('https://origam.dev')
 * const { svg } = useQrCode(url, {
 *   errorCorrectionLevel: 'M',
 *   foreground: '#000000',
 *   background: '#ffffff',
 *   margin: 2
 * })
 * </script>
 *
 * <template>
 *   <input v-model="url" placeholder="Enter URL" />
 *   <div v-html="svg" style="width: 200px; height: 200px" />
 * </template>
 * ```
 *
 * @example Custom canvas rendering using modules
 * ```vue
 * <script setup lang="ts">
 * import { ref, watchEffect } from 'vue'
 * import { useQrCode } from 'origam/composables'
 *
 * const canvas = ref<HTMLCanvasElement>()
 * const { modules } = useQrCode('https://example.com')
 *
 * watchEffect(() => {
 *   const ctx = canvas.value?.getContext('2d')
 *   if (!ctx) return
 *   const grid = modules.value
 *   const cell = 4
 *   ctx.clearRect(0, 0, canvas.value!.width, canvas.value!.height)
 *   grid.forEach((row, r) => row.forEach((dark, c) => {
 *     ctx.fillStyle = dark ? '#000' : '#fff'
 *     ctx.fillRect(c * cell, r * cell, cell, cell)
 *   }))
 * })
 * </script>
 *
 * <template>
 *   <canvas ref="canvas" :width="modules.length * 4" :height="modules.length * 4" />
 * </template>
 * ```
 */
export function useQrCode (
    value: MaybeRefOrGetter<string>,
    options: MaybeRefOrGetter<IUseQrCodeOptions> = {}
): {
    svg: ComputedRef<string>
    modules: ComputedRef<boolean[][]>
    size: ComputedRef<number>
} {
    const normalisedValue: ComputedRef<string> = computed(() => {
        const resolved = isRef(value) || typeof value === 'function' ? toValue(value) : value
        return typeof resolved === 'string' ? resolved : String(resolved ?? '')
    })

    const normalisedOptions: ComputedRef<IQrCodeResolvedOptions> = computed(() => {
        const raw = isRef(options) || typeof options === 'function' ? toValue(options) : options
        const opts: IUseQrCodeOptions = raw ?? {}

        const ratio = opts.logo?.size ?? QR_CODE_DEFAULT_LOGO_SIZE
        if (opts.logo?.src && ratio > QR_CODE_OVERLAY_MAX_RATIO && typeof console !== 'undefined') {
            console.warn(
                `[origam] useQrCode: logo size ${ratio} exceeds the recommended max (${QR_CODE_OVERLAY_MAX_RATIO}). ` +
                'Scanners may fail to decode the matrix; consider increasing error-correction to "H" or shrinking the logo.'
            )
        }

        return {
            errorCorrectionLevel: opts.errorCorrectionLevel ?? QR_CODE_DEFAULT_ECC,
            foreground: opts.foreground ?? QR_CODE_DEFAULT_FOREGROUND,
            background: opts.background ?? QR_CODE_DEFAULT_BACKGROUND,
            margin: typeof opts.margin === 'number' ? opts.margin : QR_CODE_DEFAULT_MARGIN,
            cornerRadius: typeof opts.cornerRadius === 'number' ? opts.cornerRadius : QR_CODE_DEFAULT_CORNER_RADIUS,
            logo: opts.logo
        }
    })

    const modules: ComputedRef<boolean[][]> = computed(() =>
        buildMatrix(normalisedValue.value, normalisedOptions.value.errorCorrectionLevel)
    )

    const size: ComputedRef<number> = computed(() => modules.value.length)

    const svg: ComputedRef<string> = computed(() =>
        buildSvg(modules.value, normalisedOptions.value)
    )

    return {
        svg,
        modules,
        size
    }
}
