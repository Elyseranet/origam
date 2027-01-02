/*********************************************************
 * MEDIA_SCRUBBER_MIN_RANGE
 *
 * @description
 * Smallest range used to position the scrubber, so an unknown
 * duration does not divide by zero.
 *
 * @remarks
 * The range is empty from mount to `loadedmetadata` (`max` is 0), which
 * would paint `NaN%` offsets. Floor the denominator only, never the declared
 * maximum: it would leak `aria-valuemax="1e-7"`.
 ********************************************************/
export const MEDIA_SCRUBBER_MIN_RANGE = 0.0000001
