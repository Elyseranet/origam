import { onBeforeUnmount, ref, watch } from 'vue'

import type { TMasonryAlign } from '../../types/Masonry/masonry.type'

import type { IMasonryItemRect, IMasonryLayoutResult, IUseMasonryOptions, TMasonryColumnBreakpoints } from '../../interfaces/Masonry/masonry.interface'

export type { IMasonryItemRect, IMasonryLayoutResult, IUseMasonryOptions } from '../../interfaces/Masonry/masonry.interface'

/**
 * Decide how many columns to use given a container width and a
 * breakpoint map. Picks the LARGEST key ≤ width. Falls back to
 * `defaultColumns` when no key matches (i.e. the container is narrower
 * than every declared breakpoint).
 *
 * Exposed for unit testing — the bucket-fill itself is pure.
 *
 * @example
 *   pickColumnsForWidth(750, { 600: 2, 900: 3, 1200: 4 }, 1) → 2
 *   pickColumnsForWidth(1500, { 600: 2, 900: 3, 1200: 4 }, 1) → 4
 *   pickColumnsForWidth(400, { 600: 2, 900: 3, 1200: 4 }, 1) → 1
 */
export function pickColumnsForWidth (
    width: number,
    breakpoints: TMasonryColumnBreakpoints | undefined,
    defaultColumns: number
): number {
    if (!breakpoints) return Math.max(1, Math.floor(defaultColumns))
    const entries = Object.entries(breakpoints)
        .map(([k, v]) => [Number(k), Number(v)] as [number, number])
        .filter(([k, v]) => Number.isFinite(k) && Number.isFinite(v) && k > 0 && v >= 1)
        .sort((a, b) => a[0] - b[0])
    let resolved = Math.max(1, Math.floor(defaultColumns))
    for (const [bp, cols] of entries) {
        if (width >= bp) resolved = Math.max(1, Math.floor(cols))
    }
    return resolved
}

/**
 * Pure bucket-fill algorithm. Given an ordered list of item heights, a
 * container width, a gap in px, and a column count, returns the layout
 * coordinates of every item and the final container height.
 *
 * Algorithm:
 *   1. Compute item width  = (containerWidth - (cols - 1) * gap) / cols.
 *   2. Track `columnHeights[i]` — running sum of item heights + gaps.
 *   3. For each item, place it in the column with the SMALLEST current
 *      height (ties → leftmost column). Update that column's height.
 *   4. `containerHeight` = max(columnHeights).
 *
 * No DOM access. Fully deterministic. Easy to unit-test.
 */
/** Index of the shortest column (ties → leftmost — `<` not `<=`). */
function shortestColumn (columnHeights: ReadonlyArray<number>): number {
    let col = 0
    let min = columnHeights[0]
    for (let c = 1; c < columnHeights.length; c++) {
        if (columnHeights[c] < min) {
            min = columnHeights[c]
            col = c
        }
    }
    return col
}

/** Column height without its trailing gap (an empty column stays 0). */
function columnContentHeight (columnHeight: number, gap: number): number {
    return columnHeight > 0 ? columnHeight - gap : 0
}

/**
 * Centre alignment: shift each column's items by half the unused
 * height. Computed per-column because columns rarely have the same
 * accumulated height.
 */
function centerColumns (items: IMasonryItemRect[], columnHeights: ReadonlyArray<number>, gap: number, maxHeight: number): void {
    const columnUsed = new Array<number>(columnHeights.length).fill(0)
    for (const item of items) {
        const colHeight = columnContentHeight(columnHeights[item.column], gap)
        const shift = Math.max(0, (maxHeight - colHeight) / 2)
        if (columnUsed[item.column] === 0) columnUsed[item.column] = shift
        item.top += columnUsed[item.column]
    }
}

/*********************************************************
 * bucketFill
 *
 * @description
 * Pure bucket-fill layout, the engine of `useMasonry`. Places each item, in
 * order, in the currently shortest column, from the container width, the gap
 * and the column count, and returns the rect of every item plus the
 * container height. With `align: 'center'` each column is shifted down by
 * half of its unused height. Exported so the layout can be tested without a
 * DOM.
 *
 * @example
 * ```ts
 * import { bucketFill } from 'origam/composables'
 *
 * // Four items of known heights, two columns of a 300px container, 10px gap:
 * // each item goes in the currently shortest column.
 * const { items, containerHeight, columns } = bucketFill([100, 50, 80, 120], 300, 10, 2)
 * // containerHeight 230 ; items[2] => { column: 1, left: 155, top: 60, width: 145, height: 80 }
 * ```
 ********************************************************/
export function bucketFill (
    heights: ReadonlyArray<number>,
    containerWidth: number,
    gap: number,
    columns: number,
    align: TMasonryAlign = 'top'
): IMasonryLayoutResult {
    const cols = Math.max(1, Math.floor(columns))
    const totalGap = (cols - 1) * gap
    const itemWidth = Math.max(0, (containerWidth - totalGap) / cols)
    const columnHeights = new Array<number>(cols).fill(0)
    const items: IMasonryItemRect[] = []

    for (let i = 0; i < heights.length; i++) {
        const col = shortestColumn(columnHeights)
        const left = col * (itemWidth + gap)
        const top = columnHeights[col]
        const height = Math.max(0, heights[i])
        items.push({
            index: i,
            left,
            top,
            width: itemWidth,
            height,
            column: col
        })
        // Stack the item + a gap, but only if there was a previous item
        // in this column (avoid trailing gap on empty column).
        columnHeights[col] = top + height + gap
    }

    // Subtract the trailing gap (one per non-empty column) so the
    // container hugs the last item.
    const maxHeight = columnHeights.reduce((max, h) => {
        const content = columnContentHeight(h, gap)
        return content > max ? content : max
    }, 0)

    if (align === 'center' && maxHeight > 0) {
        centerColumns(items, columnHeights, gap, maxHeight)
    }

    return {
        containerHeight: maxHeight,
        items,
        columns: cols
    }
}

/**
 * SSR-safe `ResizeObserver` factory. Returns `null` on the server side
 * — the composable falls back to a one-shot measurement on `onMounted`.
 */
function createResizeObserver (schedule: (cb: () => void) => void, callback: () => void): ResizeObserver | null {
    if (typeof window === 'undefined' || typeof ResizeObserver === 'undefined') {
        return null
    }

    /*********************************************************
     * Throttled observer
     *
     * @description
     * Coalesce multiple synchronous resize events through one frame —
     * the browser fires one per affected element.
     *
     * @description
     * The scheduler is INJECTED by the caller rather than being
     * `window.requestAnimationFrame` directly: this factory sits at
     * module level and owns no scope, so it could never cancel the
     * frame it armed (#719). The caller's scheduler is bound to the
     * component's lifetime and does.
     ********************************************************/
    return new ResizeObserver(() => schedule(callback))
}

/*********************************************************
 * JavaScript layout engine for `<OrigamMasonry>`, used when CSS-native `grid-template-rows:
 * masonry` is unavailable. It measures the container and its items and returns the reactive
 * `layout`, with `setItem` and `relayout()`.
 *
 * Public composable used by `<OrigamMasonry>` when the CSS-native
 * `grid-template-rows: masonry` is unavailable. Maintains:
 *
 *   - `containerRef` — bind to the container element.
 *   - `itemRefs`     — bind via `:ref="(el) => setItem(idx, el)"` on
 *                      each masonry child.
 *   - `layout`       — reactive layout result (heights, item rects).
 *   - `setItem`      — register a child element. Idempotent.
 *   - `relayout()`   — manual re-measure; useful after async content
 *                      load (images, fonts) that doesn't trigger
 *                      `ResizeObserver`.
 *
 * Lifecycle:
 *   - On mount: install a `ResizeObserver` on the container AND on
 *     every registered item. Run the first layout.
 *   - On every observed mutation: re-measure heights, re-run bucket-fill.
 *   - On unmount: disconnect observers.
 *
 * @example
 * ```ts
 * import { ref } from 'vue'
 * import { useMasonry } from 'origam/composables'
 *
 * const { containerRef, setItem, layout, relayout } = useMasonry({
 *     columnsRef: ref(3),
 *     gapRef: ref(16),
 *     breakpointsRef: ref({ 600: 2, 900: 3 })
 * })
 * // Set containerRef.value to the container element, call setItem(index, el)
 * // for each child, and position each child from layout.value.items[index].
 * ```
 *
 * @example Responsive breakpoints
 * ```vue
 * <script setup lang="ts">
 * import { ref } from 'vue'
 * import { useMasonry } from 'origam/composables'
 *
 * const { containerRef, setItem, layout, relayout } = useMasonry({
 *   columnsRef: ref(1),
 *   gapRef: ref(12),
 *   breakpointsRef: ref({ 600: 2, 900: 3, 1200: 4 }),
 *   alignRef: ref('center')
 * })
 * </script>
 * ```
 *
 * @param options Reactive layout settings such as the column count.
 ********************************************************/
export function useMasonry (options: IUseMasonryOptions) {
    const containerRef = ref<HTMLElement | null>(null)
    const items = new Map<number, HTMLElement>()
    const layout = ref<IMasonryLayoutResult>({
        containerHeight: 0,
        items: [],
        columns: Math.max(1, options.columnsRef.value || 1)
    })

    let containerObserver: ResizeObserver | null = null
    let itemObserver: ResizeObserver | null = null

    /*********************************************************
     * scheduleFrame — rAF bound to the component's lifetime (#719)
     *
     * @description
     * Two sites armed a frame nothing cancelled: the first-paint
     * measurement, and the `ResizeObserver` throttle. `relayout()` reads
     * the container's `clientWidth` and every item's `offsetHeight`; a
     * frame landing after the environment is destroyed is the #706
     * family.
     *
     * @description
     * The ResizeObserver case is why the flag exists alongside the
     * cancel: the RO callback is itself a deferred continuation, so a
     * schedule request can arrive AFTER `onBeforeUnmount` has run and
     * there is no handle to cancel at that moment.
     *
     * @description
     * Every armed id is tracked, NOT just the latest. Collapsing them into
     * a single handle would make a later call supersede an earlier one —
     * a coalescing semantic this scope never had, and one no failing test
     * asks for. The fix adds cancellation at dispose and nothing else.
     ********************************************************/
    const frames = new Set<number>()
    let disposed = false

    const scheduleFrame = (cb: () => void) => {
        if (disposed || typeof window === 'undefined') return

        const id = window.requestAnimationFrame(() => {
            frames.delete(id)
            cb()
        })

        frames.add(id)
    }

    const setItem = (index: number, el: HTMLElement | null) => {
        const previous = items.get(index)
        if (previous && previous !== el && itemObserver) {
            itemObserver.unobserve(previous)
        }
        if (!el) {
            items.delete(index)
            return
        }
        items.set(index, el)
        if (itemObserver) itemObserver.observe(el)
    }

    const measureHeights = (): number[] => {
        const heights: number[] = []
        // Items are keyed by render index — collect them in ascending
        // order so the algorithm sees the original DOM order.
        const sorted = Array.from(items.entries()).sort((a, b) => a[0] - b[0])
        for (const [, el] of sorted) {
            // `offsetHeight` includes border + padding, matches the
            // child's painted height. Read once per pass.
            heights.push(el.offsetHeight)
        }
        return heights
    }

    const relayout = () => {
        const container = containerRef.value
        if (!container) return
        const width = container.clientWidth
        if (width <= 0) {
            // Container not yet laid out (display: none, detached, …).
            // Bail out — next ResizeObserver tick will retry.
            return
        }
        const cols = pickColumnsForWidth(
            width,
            options.breakpointsRef?.value,
            options.columnsRef.value
        )
        const heights = measureHeights()
        const align = options.alignRef?.value ?? 'top'
        layout.value = bucketFill(heights, width, options.gapRef.value, cols, align)
    }

    // Watch containerRef instead of relying on onMounted: the composable's
    // onMounted fires BEFORE the component's own onMounted, so containerRef
    // is still null at that point (the component assigns it in its own
    // onMounted). By watching the ref we install the observers as soon as
    // the component sets containerRef.value = rootEl, regardless of the
    // hook execution order.
    watch(
        containerRef,
        (container, previous) => {
            // Tear down observers for the previous element (if any).
            if (previous) {
                containerObserver?.unobserve(previous)
            }

            if (!container) return

            // Lazily create observers on first non-null container.
            if (!containerObserver) {
                containerObserver = createResizeObserver(scheduleFrame, relayout)
            }
            if (!itemObserver) {
                itemObserver = createResizeObserver(scheduleFrame, relayout)
            }

            if (containerObserver) containerObserver.observe(container)
            if (itemObserver) {
                for (const el of items.values()) itemObserver.observe(el)
            }

            // First-paint measurement. Wait one frame so the children have
            // had time to lay out (especially images / web fonts).
            if (typeof window !== 'undefined') {
                scheduleFrame(relayout)
            } else {
                relayout()
            }
        },
        { immediate: false }
    )

    onBeforeUnmount(() => {
        disposed = true

        for (const id of frames) window.cancelAnimationFrame(id)

        frames.clear()

        containerObserver?.disconnect()
        itemObserver?.disconnect()
        containerObserver = null
        itemObserver = null
        items.clear()
    })

    // React to prop changes without waiting for a resize event.
    watch(
        () => [options.columnsRef.value, options.gapRef.value, options.alignRef?.value, options.breakpointsRef?.value],
        () => relayout(),
        { deep: true }
    )

    return {
        containerRef,
        setItem,
        layout,
        relayout
    }
}
