import { computed, ref } from 'vue'

import {
    CHART_ZOOM_MIN_VISIBLE_CATEGORIES,
    CHART_ZOOM_WHEEL_STEP
} from '../../consts/Chart/chart-cartesian.const'

/*********************************************************
 * Manages interactive zoom and pan state for `<OrigamChartCartesian>` as a closed range of
 * category indices, kept inside clamping invariants.
 *
 * The zoom window is expressed as a closed `[zoomStart, zoomEnd]`
 * range of **category indices** (integers). The engine clips the
 * category array and re-computes the X scale against the visible
 * subset before handing off to the path generator.
 *
 * Invariants maintained by every mutating method:
 *   - `0 ≤ zoomStart < zoomEnd ≤ dataLength - 1`
 *   - `zoomEnd - zoomStart ≥ CHART_ZOOM_MIN_VISIBLE_CATEGORIES - 1`
 *
 * @param options.dataLength  Reactive getter returning the total
 *   number of categories (or data points when no categories array
 *   is provided). Must always be ≥ 1.
 *
 * @example
 * ```ts
 * import { useChartZoom } from 'origam/composables'
 *
 * const categories = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
 * const { zoomStart, zoomEnd, isZoomed, zoomTo, zoomBy, zoomReset } = useChartZoom({
 *     dataLength: () => categories.length
 * })
 *
 * zoomTo(1, 3)       // show Feb..Apr (indexes are clamped to the data)
 * zoomBy(0.2, 0.5)   // zoom in by 20 % around the centre of the window
 * zoomReset()        // back to the full range
 * ```
 *
 * @example Basic scroll-wheel zoom
 * ```vue
 * <script setup lang="ts">
 * import { useChartZoom } from 'origam/composables'
 *
 * const categories = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
 *
 * const {
 *   zoomStart,
 *   zoomEnd,
 *   isZoomed,
 *   zoomReset,
 *   zoomBy,
 *   panBy,
 *   WHEEL_ZOOM_STEP
 * } = useChartZoom({ dataLength: () => categories.length })
 *
 * function onWheel(event: WheelEvent) {
 *   event.preventDefault()
 *   const delta = event.deltaY > 0 ? WHEEL_ZOOM_STEP : -WHEEL_ZOOM_STEP
 *   zoomBy(delta, 0.5)
 * }
 * </script>
 *
 * <template>
 *   <div @wheel.prevent="onWheel">
 *     <span>Showing {{ zoomStart }} – {{ zoomEnd }}</span>
 *     <button v-if="isZoomed" @click="zoomReset">Reset zoom</button>
 *   </div>
 * </template>
 * ```
 *
 * @example Programmatic pan
 * ```vue
 * <script setup lang="ts">
 * import { useChartZoom } from 'origam/composables'
 *
 * const { panBy, zoomTo } = useChartZoom({ dataLength: () => 12 })
 *
 * // Zoom in on months 2–5 then pan right by 1
 * zoomTo(2, 5)
 * panBy(1) // now shows [3, 6]
 * </script>
 * ```
 *
 * @param options `dataLength` returns the number of categories.
 ********************************************************/
export function useChartZoom(options: { dataLength: () => number }) {
    const zoomStart = ref<number>(0)
    const zoomEnd = ref<number>(Infinity)

    const isDragging = ref(false)
    const dragStartPx = ref<number | null>(null)
    const dragEndPx = ref<number | null>(null)

    const isZoomed = computed<boolean>(() => {
        const len = options.dataLength()
        return zoomStart.value > 0 || (zoomEnd.value < len - 1 && Number.isFinite(zoomEnd.value))
    })

    const effectiveEnd = computed<number>(() => {
        const len = options.dataLength()
        return Number.isFinite(zoomEnd.value)
            ? Math.min(zoomEnd.value, len - 1)
            : Math.max(0, len - 1)
    })

    /*********************************************************
     * applyZoom
     *
     * @description
     * Clamps a proposed range so it satisfies every invariant, then writes it
     * to the refs.
     ********************************************************/
    const applyZoom = (start: number, end: number): void => {
        const len = options.dataLength()
        if (len <= 0) return
        const maxIdx = len - 1
        let s = Math.max(0, Math.min(start, maxIdx))
        let e = Math.max(0, Math.min(end, maxIdx))
        if (s > e) [s, e] = [e, s]
        if (e - s < CHART_ZOOM_MIN_VISIBLE_CATEGORIES - 1) {
            e = Math.min(maxIdx, s + CHART_ZOOM_MIN_VISIBLE_CATEGORIES - 1)
        }
        zoomStart.value = Math.round(s)
        zoomEnd.value = Math.round(e)
    }

    /*********************************************************
     * zoomTo
     *
     * @description
     * Zooms to an explicit range of category indexes.
     ********************************************************/
    const zoomTo = (start: number, end: number): void => {
        applyZoom(start, end)
    }

    /*********************************************************
     * zoomReset
     *
     * @description
     * Restores the full range.
     ********************************************************/
    const zoomReset = (): void => {
        zoomStart.value = 0
        zoomEnd.value = Infinity
    }

    /*********************************************************
     * zoomBy
     *
     * @description
     * Zooms by a fraction of the visible window, around `anchorFraction` (0 is
     * the left edge, 1 the right edge). A positive delta narrows the window.
     *
     * @description
     * ⛔ Guards against a window already at its minimum width, and against
     * `NaN` or out-of-range values from floating-point arithmetic.
     ********************************************************/
    const zoomBy = (deltaFraction: number, anchorFraction: number): void => {
        const len = options.dataLength()
        if (len <= 0) return
        const cur = effectiveEnd.value
        const visibleRange = cur - zoomStart.value
        if (visibleRange < CHART_ZOOM_MIN_VISIBLE_CATEGORIES - 1 && deltaFraction > 0) return

        const anchor = zoomStart.value + visibleRange * Math.max(0, Math.min(1, anchorFraction))
        const newStart = anchor - (anchor - zoomStart.value) * (1 - deltaFraction)
        const newEnd = anchor + (cur - anchor) * (1 - deltaFraction)
        applyZoom(newStart, newEnd)
    }

    /*********************************************************
     * panBy
     *
     * @description
     * Shifts the window by a number of categories, positive to the right. Its
     * size is kept, and nothing happens when it would leave the bounds.
     ********************************************************/
    const panBy = (deltaCategories: number): void => {
        const len = options.dataLength()
        if (len <= 0) return
        const cur = effectiveEnd.value
        const windowSize = cur - zoomStart.value
        const newStart = Math.max(0, Math.min(len - 1 - windowSize, zoomStart.value + deltaCategories))
        applyZoom(newStart, newStart + windowSize)
    }

    /*********************************************************
     * pxToCategoryIndex
     *
     * @description
     * Converts an X position of the plot, in SVG coordinates, to a fractional
     * category index between 0 and `dataLength - 1`.
     ********************************************************/
    const pxToCategoryIndex = (
        svgX: number,
        plotX0: number,
        plotX1: number
    ): number => {
        const len = options.dataLength()
        if (len <= 1) return 0
        const ratio = Math.max(0, Math.min(1, (svgX - plotX0) / Math.max(1, plotX1 - plotX0)))
        const cur = effectiveEnd.value
        return zoomStart.value + ratio * (cur - zoomStart.value)
    }

    /*********************************************************
     * categoryIndexToPx
     *
     * @description
     * The reverse conversion, used to position the drag-selection overlay.
     ********************************************************/
    const categoryIndexToPx = (
        categoryIndex: number,
        plotX0: number,
        plotX1: number
    ): number => {
        const cur = effectiveEnd.value
        const windowSize = Math.max(1, cur - zoomStart.value)
        const ratio = (categoryIndex - zoomStart.value) / windowSize
        return plotX0 + ratio * (plotX1 - plotX0)
    }

    return {
        zoomStart,
        zoomEnd: effectiveEnd,
        zoomEndRaw: zoomEnd,
        isDragging,
        dragStartPx,
        dragEndPx,
        isZoomed,
        zoomTo,
        zoomReset,
        zoomBy,
        panBy,
        pxToCategoryIndex,
        categoryIndexToPx,
        WHEEL_ZOOM_STEP: CHART_ZOOM_WHEEL_STEP
    }
}
