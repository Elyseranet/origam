/*********************************************************
 * SNACKBAR_COUNTDOWN_FALLBACK_TRANSITION_S
 *
 * @description
 * Fallback step of the snackbar countdown bar, in seconds, when no
 * transition duration can be read.
 *
 * @remarks
 * `useCountdown` ticks at the snackbar's own `transition-duration`, so each
 * step of the bar lands when the previous one ends and the motion looks
 * continuous. Used when `start()` gets no element or the computed duration
 * is not numeric.
 ********************************************************/
export const SNACKBAR_COUNTDOWN_FALLBACK_TRANSITION_S = 0.2
/*********************************************************
 * SNACKBAR_COUNTDOWN_FALLBACK_INTERVAL_MS
 *
 * @description
 * Fallback step of the snackbar countdown, in milliseconds.
 ********************************************************/
export const SNACKBAR_COUNTDOWN_FALLBACK_INTERVAL_MS = 200

/*********************************************************
 * SNACKBAR_COUNTDOWN_MS_PER_SECOND
 *
 * @description
 * Converts the CSS transition duration, in seconds, to milliseconds.
 ********************************************************/
export const SNACKBAR_COUNTDOWN_MS_PER_SECOND = 1000
