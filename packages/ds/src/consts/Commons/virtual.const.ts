export const UP = -1
export const DOWN = 1

export const BUFFER_PX = 100

/*********************************************************
 * VIRTUAL_FALLBACK_ITEM_HEIGHT_PX
 *
 * @description
 * Item height in pixels assumed by virtual scroll before a row is
 * measured and when no `itemHeight` is set.
 ********************************************************/
export const VIRTUAL_FALLBACK_ITEM_HEIGHT_PX = 16

/*********************************************************
 * VIRTUAL_SCROLL_SEQUENCE_MS
 *
 * @description
 * Pause in milliseconds after which the next scroll event starts a
 * new scroll sequence.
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
 ********************************************************/
export const VIRTUAL_SCROLL_EASING = 'easeInOutCubic'