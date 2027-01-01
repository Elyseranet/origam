/**
 * Default `<audio>`/`<video preload>` hint forwarded to the native
 * element when no consumer override is provided. `'metadata'` loads
 * just enough to compute the duration without auto-buffering, which
 * is the lightest sane default for the Media composables.
 */
export const MEDIA_DEFAULT_PRELOAD: 'none' | 'metadata' | 'auto' = 'metadata'

/**
 * Default `<audio>`/`<video volume>` (0..1). Full volume — matches the
 * native default but materialised here so `useMediaPlayer`,
 * `<OrigamAudio>` and `<OrigamVideo>` can agree on a single source of
 * truth instead of re-typing the literal.
 */
export const MEDIA_DEFAULT_VOLUME = 1

/*********************************************************
 * MEDIA_MIN_VOLUME
 *
 * @description
 * Lowest value of the media volume scale; raising the volume above
 * it unmutes the player.
 *
 * @remarks
 * `setVolume` clamps to these bounds because the native `volume` setter
 * throws `IndexSizeError` outside them, which a slider bound to unvalidated
 * input would trigger.
 ********************************************************/
export const MEDIA_MIN_VOLUME = 0
/*********************************************************
 * MEDIA_MAX_VOLUME
 *
 * @description
 * Highest value of the media volume scale.
 ********************************************************/
export const MEDIA_MAX_VOLUME = 1

/*********************************************************
 * MEDIA_DEFAULT_PLAYBACK_RATE
 *
 * @description
 * Default `HTMLMediaElement.playbackRate` — `1` is normal speed.
 ********************************************************/
export const MEDIA_DEFAULT_PLAYBACK_RATE = 1

/*********************************************************
 * MEDIA_MIN_PLAYBACK_RATE
 *
 * @description
 * Lowest playback speed accepted by `setPlaybackRate`.
 *
 * @remarks
 * Negative rates are not supported by every engine, and rates above 4 are
 * typically inaudible.
 ********************************************************/
export const MEDIA_MIN_PLAYBACK_RATE = 0.25
/*********************************************************
 * MEDIA_MAX_PLAYBACK_RATE
 *
 * @description
 * Highest playback speed accepted by `setPlaybackRate`.
 ********************************************************/
export const MEDIA_MAX_PLAYBACK_RATE = 4

/*********************************************************
 * MEDIA_UNKNOWN_ERROR_MESSAGE
 *
 * @description
 * Fallback message used when the element fires `error` but exposes no
 * `MediaError` to explain it — some engines null the property on a
 * torn-down source.
 ********************************************************/
export const MEDIA_UNKNOWN_ERROR_MESSAGE = 'Unknown media error'

/*********************************************************
 * MEDIA_AUTOPLAY_SUPPRESSED_WARNING
 *
 * @description
 * Console warning emitted when the consumer asked for `autoplay` but
 * the OS reports `prefers-reduced-motion: reduce`.
 * @description
 * Autoplay is the worst offender for users with vestibular
 * sensitivity, so the accessibility setting wins — the warning exists
 * so the override is not silent.
 ********************************************************/
export const MEDIA_AUTOPLAY_SUPPRESSED_WARNING = '[origam:media] `autoplay` requested but the user prefers reduced motion; autoplay was suppressed.'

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
