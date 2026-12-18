import {
    computed,
    onBeforeUnmount,
    onMounted,
    ref,
    shallowRef,
    watch
} from 'vue'

import { DEFAULT_SHEET_SNAP_POINTS, SHEET_FAST_FLICK_THRESHOLD as FAST_FLICK_THRESHOLD } from '../../consts/Sheet/sheet.const'
import type { ISheetSwipeOptions } from '../../interfaces/Sheet/sheet-swipe-options.interface'
import type { ISheetSwipeReturn } from '../../interfaces/Sheet/sheet-swipe-return.interface'
import type { TSheetSnapId, TSheetSnapPoint } from '../../types/Sheet/sheet.type'

// Re-export so existing `import { DEFAULT_SHEET_SNAP_POINTS } from
// '@/composables'` callsites continue to resolve. The const itself
// lives in `src/consts/Sheet/sheet.const.ts` per the
// global CLAUDE.md "Constants ONLY in src/consts/" rule.
export { DEFAULT_SHEET_SNAP_POINTS } from '../../consts/Sheet/sheet.const'

// `FAST_FLICK_THRESHOLD` lives in `src/consts/Sheet/sheet.const.ts`
// (exported there as `SHEET_FAST_FLICK_THRESHOLD`).

/**
 * Resolve a height token (number → px, string → CSS length) to absolute
 * pixels at the current viewport. SSR-safe: when `window` is missing we
 * fall back to a 0/static interpretation since the DOM cannot be read
 * anyway.
 *
 * Exported so `OrigamSheet.vue` can share this exact resolution logic
 * (capping the live drag height, and ordering snap points for the
 * keyboard path on the drag handle) instead of re-implementing a second,
 * slightly different regex — see the "Reuse existing composables/utils"
 * rule in the project CLAUDE.md.
 *
 * @example
 * ```ts
 * import { resolveHeightPx } from 'origam/composables'
 *
 * resolveHeightPx(240)    // 240
 * resolveHeightPx('50vh') // half of window.innerHeight (0 during SSR)
 * resolveHeightPx('abc')  // 0
 * ```
 */
export function resolveHeightPx (height: number | string): number {
    if (typeof height === 'number') return height
    if (typeof window === 'undefined') return 0

    const value = String(height).trim()
    // Numeric string with optional unit
    const match = /^([\d.]+)(px|vh|vw|%|rem|em)?$/i.exec(value)
    if (!match) return 0
    const num = parseFloat(match[1])
    const unit = (match[2] ?? 'px').toLowerCase()

    switch (unit) {
        case 'px': return num
        // For a bottom-sheet, `vh`, `%` and `vw` all map to viewport
        // height — `%` is the conventional shorthand designers reach for
        // even though strictly speaking a percentage on `height` resolves
        // against the parent. We expose `vh` as the canonical unit and
        // treat % the same way; documented in the prop's TSDoc.
        case 'vh':
        case '%':
            return (window.innerHeight * num) / 100
        case 'vw':
            return (window.innerWidth * num) / 100
        case 'rem':
        case 'em': {
            const root = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
            return num * root
        }
        default:
            return num
    }
}

/**
 * Bottom-sheet swipe gesture composable.
 *
 * Encapsulates pointerdown → pointermove → pointerup tracking, exposes
 * a reactive `currentSnap` plus live drag offset, and snaps to the
 * nearest point on release using either velocity (fast flick) or
 * absolute distance (slow drag). Pointer events cover both mouse and
 * touch, so the same code path drives the desktop story and the mobile
 * device.
 *
 * Contract:
 * - Only the **handle** receives pointer events. The rest of the sheet
 *   stays interactive (lists scroll, buttons click) — exactly like the
 *   Material 3 / iOS sheet patterns.
 * - During a drag we set `transition: none` via the `isDragging` flag so
 *   the user sees 1:1 finger tracking. On release we restore the
 *   transition and animate to the resolved snap.
 * - `persistent` blocks the `closed` snap; the gesture falls back to
 *   the next-lowest snap point.
 */

/*********************************************************
 * useSheetSwipe
 *
 * @description
 * Drag gesture of an `<origam-sheet>`: follows the finger on the element or on its handle,
 * then snaps to the nearest snap point on release. Snap points are sorted by increasing height
 * before use.
 *
 * Geste de glissement d'un `<origam-sheet>` : suit le doigt sur l'element ou
 * sur sa poignee, puis s'aimante au point d'accroche le plus proche a la
 * relache.
 *
 * @description
 * Les points d'accroche sont TRIES PAR HAUTEUR CROISSANTE avant usage. C'est
 * ce qui permet aux recherches d'index (`snaps[i+1]`, `snaps[i-1]`) de
 * designer les voisins visuels ; sur une liste non triee, glisser vers le haut
 * pourrait aimanter vers le bas.
 *
 * @description
 * `persistent` empeche la fermeture par glissement — le dernier cran reste le
 * plus bas point d'accroche au lieu d'etre l'etat ferme.
 *
 * @example
 * ```ts
 * import { ref } from 'vue'
 * import { useSheetSwipe } from 'origam/composables'
 *
 * const el = ref<HTMLElement | null>(null)
 * const handle = ref<HTMLElement | null>(null)
 *
 * // Drag the handle to move the sheet between its snap points.
 * const { currentSnap, currentSnapHeight, isDragging, snapTo, dismiss } = useSheetSwipe({
 *     el,
 *     handle,
 *     snapPoints: ref([
 *         { id: 'closed', height: 0 },
 *         { id: 'half', height: '50vh' },
 *         { id: 'full', height: '90vh' }
 *     ]),
 *     defaultSnap: ref('half')
 * })
 * ```
 *
 * @example Basic bottom sheet with swipe gesture
 * ```vue
 * <script setup lang="ts">
 * import { ref, computed } from 'vue'
 * import { useSheetSwipe } from 'origam/composables'
 * import { DEFAULT_SHEET_SNAP_POINTS } from 'origam/consts'
 *
 * const el = ref<HTMLElement>()
 * const handle = ref<HTMLElement>()
 *
 * const { currentSnap, dragOffset, isDragging, snapTo, dismiss, currentSnapHeight } =
 *   useSheetSwipe({
 *     el,
 *     handle,
 *     snapPoints: ref(DEFAULT_SHEET_SNAP_POINTS),
 *     defaultSnap: ref('half'),
 *     persistent: ref(false),
 *     disabled: ref(false),
 *   })
 *
 * const sheetStyle = computed(() => ({
 *   height: `${currentSnapHeight.value + dragOffset.value}px`,
 *   transition: isDragging.value ? 'none' : 'height 0.3s ease',
 * }))
 * </script>
 *
 * <template>
 *   <div ref="el" class="sheet" :style="sheetStyle">
 *     <div ref="handle" class="sheet__handle" />
 *     <div class="sheet__content">
 *       <origam-btn @click="snapTo('full')">Expand</origam-btn>
 *       <origam-btn @click="dismiss">Dismiss</origam-btn>
 *     </div>
 *   </div>
 * </template>
 * ```
 ********************************************************/
export function useSheetSwipe (options: ISheetSwipeOptions): ISheetSwipeReturn {
    const {
        handle,
        snapPoints,
        defaultSnap,
        disabled,
        persistent
    } = options

    // Resolve effective snap-points list — sort by height ASC so
    // index lookups (`snaps[i+1]`, `snaps[i-1]`) map to neighbours in
    // monotonic visual order.
    const sortedSnaps = computed<Array<TSheetSnapPoint>>(() => {
        const src = snapPoints?.value ?? DEFAULT_SHEET_SNAP_POINTS
        return [...src].sort((a, b) => resolveHeightPx(a.height) - resolveHeightPx(b.height))
    })

    const currentSnap = ref<TSheetSnapId>(defaultSnap?.value ?? 'half')

    const currentSnapHeight = computed(() => {
        const snap = sortedSnaps.value.find(s => s.id === currentSnap.value)
            ?? sortedSnaps.value[Math.floor(sortedSnaps.value.length / 2)]
        return resolveHeightPx(snap?.height ?? 0)
    })

    const dragOffset = shallowRef(0)
    const isDragging = shallowRef(false)

    // Keep currentSnap in sync with an external defaultSnap binding —
    // useful when the host swaps the v-model binding programmatically.
    watch(() => defaultSnap?.value, (next) => {
        if (next && next !== currentSnap.value) currentSnap.value = next
    })

    /** Internal pointer state. */
    let startY = 0
    let startTime = 0
    let baselineHeight = 0
    let activePointer: number | null = null

    /**
     * Snap-resolution algorithm.
     *
     * Inputs:
     *   - `releaseY`     last pointermove clientY
     *   - `releaseTime`  performance.now() at release
     *   - `delta`        net Δ in px since pointerdown (positive = drag up)
     *   - `velocity`     px/ms (positive = upward motion)
     *
     * Strategy: above `FAST_FLICK_THRESHOLD`, hop one step in the flick
     * direction; otherwise pick the snap whose pixel height is closest
     * to the projected height (baseline + delta).
     */
    function resolveSnap (delta: number, velocity: number): TSheetSnapId {
        const snaps = sortedSnaps.value
        if (snaps.length === 0) return currentSnap.value

        const currentIdx = Math.max(0, snaps.findIndex(s => s.id === currentSnap.value))
        const goingUp = velocity > 0   // pointer moving up = sheet expanding
        const goingDown = velocity < 0
        const speed = Math.abs(velocity)

        // Fast flick → step one snap in the gesture direction.
        if (speed >= FAST_FLICK_THRESHOLD) {
            let nextIdx = currentIdx
            if (goingUp) nextIdx = Math.min(snaps.length - 1, currentIdx + 1)
            else if (goingDown) nextIdx = Math.max(0, currentIdx - 1)
            const candidate = snaps[nextIdx]
            return enforcePersistent(candidate.id, snaps)
        }

        // Slow release → nearest snap by absolute height.
        const projectedHeight = baselineHeight + delta
        let bestId = snaps[0].id
        let bestDist = Number.POSITIVE_INFINITY
        for (const s of snaps) {
            const dist = Math.abs(resolveHeightPx(s.height) - projectedHeight)
            if (dist < bestDist) {
                bestDist = dist
                bestId = s.id
            }
        }
        return enforcePersistent(bestId, snaps)
    }

    /**
     * `persistent` blocks `closed` — fall back to the next non-closed
     * snap (the closest non-zero one, which is `peek` in the default
     * preset).
     */
    function enforcePersistent (candidate: TSheetSnapId, snaps: Array<TSheetSnapPoint>): TSheetSnapId {
        if (!persistent?.value) return candidate
        if (candidate !== 'closed') return candidate
        const fallback = snaps.find(s => s.id !== 'closed' && resolveHeightPx(s.height) > 0)
        return fallback ? fallback.id : candidate
    }

    function snapTo (id: TSheetSnapId) {
        const snaps = sortedSnaps.value
        const target = enforcePersistent(id, snaps)
        if (snaps.some(s => s.id === target)) {
            currentSnap.value = target
            dragOffset.value = 0
        }
    }

    function dismiss () {
        snapTo('closed')
    }

    /*********************************************************
     * pointer handlers
     ********************************************************/
    function onPointerDown (e: PointerEvent) {
        if (disabled?.value) return
        const target = handle.value
        if (!target) return

        activePointer = e.pointerId
        startY = e.clientY
        startTime = e.timeStamp
        baselineHeight = currentSnapHeight.value
        dragOffset.value = 0
        isDragging.value = true

        try {
            target.setPointerCapture(e.pointerId)
        } catch {
            // setPointerCapture is best-effort; harmless if the runtime
            // refuses (synthetic event in jsdom, detached element, …).
        }
        // We want to suppress the page's vertical scroll while the user
        // grips the handle. preventDefault on touchstart-equivalent
        // pointerdown is a no-op on most browsers, but the pointermove
        // handler explicitly suppresses native scroll via touch-action.
    }

    function onPointerMove (e: PointerEvent) {
        if (!isDragging.value || activePointer !== e.pointerId) return
        if (e.cancelable) e.preventDefault()

        // Sheet grows when the finger moves UP the screen (clientY ↓).
        // Translate to a "delta" expressed in *sheet-height pixels*.
        const delta = startY - e.clientY
        dragOffset.value = delta
    }

    function onPointerUp (e: PointerEvent) {
        if (!isDragging.value || activePointer !== e.pointerId) return
        const delta = startY - e.clientY
        const dt = Math.max(1, e.timeStamp - startTime)  // guard ÷0
        const velocity = delta / dt                       // px / ms, +up

        try {
            handle.value?.releasePointerCapture(e.pointerId)
        } catch {
            // Ignore — pointer was never captured (jsdom synthesis case).
        }

        const next = resolveSnap(delta, velocity)
        currentSnap.value = next
        dragOffset.value = 0
        isDragging.value = false
        activePointer = null
    }

    function onPointerCancel () {
        // Treat cancel as "settle back to current snap" — never dismiss
        // unintentionally on an OS-level interruption.
        dragOffset.value = 0
        isDragging.value = false
        activePointer = null
    }

    /*********************************************************
     * lifecycle
     ********************************************************/
    function bind () {
        const target = handle.value
        if (!target) return
        target.addEventListener('pointerdown', onPointerDown, { passive: false })
        target.addEventListener('pointermove', onPointerMove, { passive: false })
        target.addEventListener('pointerup', onPointerUp,    { passive: false })
        target.addEventListener('pointercancel', onPointerCancel, { passive: false })
        target.addEventListener('pointerleave', onPointerCancel, { passive: false })
    }

    function unbind () {
        const target = handle.value
        if (!target) return
        target.removeEventListener('pointerdown', onPointerDown)
        target.removeEventListener('pointermove', onPointerMove)
        target.removeEventListener('pointerup', onPointerUp)
        target.removeEventListener('pointercancel', onPointerCancel)
        target.removeEventListener('pointerleave', onPointerCancel)
    }

    onMounted(() => {
        bind()
    })

    // Re-bind when the handle ref changes (handle conditionally rendered,
    // re-mount after `<keep-alive>`, …).
    watch(handle, (next, prev) => {
        if (prev) {
            prev.removeEventListener('pointerdown', onPointerDown)
            prev.removeEventListener('pointermove', onPointerMove)
            prev.removeEventListener('pointerup', onPointerUp)
            prev.removeEventListener('pointercancel', onPointerCancel)
            prev.removeEventListener('pointerleave', onPointerCancel)
        }
        if (next) bind()
    })

    onBeforeUnmount(() => {
        unbind()
    })

    return {
        currentSnap,
        dragOffset,
        isDragging,
        snapTo,
        dismiss,
        currentSnapHeight
    }
}
