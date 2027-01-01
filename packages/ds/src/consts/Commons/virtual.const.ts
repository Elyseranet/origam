export const UP = -1
export const DOWN = 1

export const BUFFER_PX = 100

/*********************************************************
 * VIRTUAL_FALLBACK_ITEM_HEIGHT_PX
 *
 * @description
 * Item height in pixels assumed by virtual scroll before a row is
 * measured and when no `itemHeight` is set.
 *
 * @remarks
 * Keep it small: the first paint must over-render, since a guess too
 * large shows a single item and then jumps.
 ********************************************************/
export const VIRTUAL_FALLBACK_ITEM_HEIGHT_PX = 16

/*********************************************************
 * VIRTUAL_SCROLL_SEQUENCE_MS
 *
 * @description
 * Pause in milliseconds after which the next scroll event starts a
 * new scroll sequence.
 *
 * @remarks
 * At the start of a sequence the velocity is reset to a plain
 * direction sign and `markerOffset` is measured again, a reflow paid
 * only once per sequence.
 ********************************************************/
export const VIRTUAL_SCROLL_SEQUENCE_MS = 500

/*********************************************************
 * VIRTUAL_SCROLL_DURATION_MS
 *
 * @description
 * Default animation duration (ms) for `scrollToIndex` when neither the
 * per-call options nor the `scrollDuration` prop provide one.
 ********************************************************/
export const VIRTUAL_SCROLL_DURATION_MS = 300

/*********************************************************
 * VIRTUAL_SCROLL_EASING
 *
 * @description
 * Default easing of `scrollToIndex` in virtual scroll.
 *
 * @remarks
 * Names are the keys of the `patterns` map in `goTo.util.ts`.
 ********************************************************/
export const VIRTUAL_SCROLL_EASING = 'easeInOutCubic'