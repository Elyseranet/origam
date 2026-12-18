import {
    onBeforeUnmount,
    onMounted,
    ref,
    type Ref,
    toValue
} from 'vue'

import {
    MEDIA_AUTOPLAY_SUPPRESSED_WARNING,
    MEDIA_DEFAULT_PLAYBACK_RATE,
    MEDIA_DEFAULT_VOLUME,
    MEDIA_MAX_PLAYBACK_RATE,
    MEDIA_MAX_VOLUME,
    MEDIA_MIN_PLAYBACK_RATE,
    MEDIA_MIN_VOLUME,
    MEDIA_UNKNOWN_ERROR_MESSAGE
} from '../../consts/Media/media.const'

import type { IMediaPlayerMethods, IMediaPlayerState, IUseMediaPlayerOptions } from '../../interfaces/Media/media-player.interface'

/*********************************************************
 * prefersReducedMotion (import)
 *
 * @description
 * Shared with `animate()` — see `utils/Commons/animation.util.ts` for the
 * doc; kept as a single implementation rather than duplicated per
 * consumer (cf. CLAUDE.md "reuse before writing" rule).
 ********************************************************/
import { noop } from '../../utils/Commons/commons.util'
import { prefersReducedMotion } from '../../utils/Commons/animation.util'

// `MEDIA_DEFAULT_VOLUME` lives in `src/consts/Media/media.const.ts`.
// SFC `withDefaults(...)` blocks in `<OrigamVideo>` / `<OrigamAudio>`
// keep the literal inline (cf. CLAUDE.md "inline literals only" rule).

/**
 * Resolve the end of the buffered range to a single number. The native
 * `TimeRanges` API exposes potentially-disjoint chunks (browsers may
 * pre-fetch a few seconds before the playhead AND a chunk at the end
 * of the stream); for a progress UI we only care about the right edge
 * of the latest contiguous chunk, which is `end(length - 1)`.
 */
function readBufferedEnd (media: HTMLMediaElement): number {
    if (!media.buffered || media.buffered.length === 0) return 0
    try {
        return media.buffered.end(media.buffered.length - 1)
    } catch {
        return 0
    }
}

/**
 * Headless media-player composable. Owns the media-shared runtime
 * state (`playing`, `paused`, `currentTime`, `duration`, `buffered`,
 * `volume`, `muted`, `playbackRate`, `ready`, `loading`, `error`,
 * `remoteAvailable`, `remoteState`) and exposes imperative methods
 * that wrap the standard `HTMLMediaElement` API.
 *
 * Works for BOTH `HTMLVideoElement` and `HTMLAudioElement` — the
 * composable types its element ref against `HTMLMediaElement`, the
 * common ancestor. `useVideoPlayer` and `useAudioPlayer` layer their
 * own specialisations on top of this base.
 *
 * @example
 * ```ts
 * const audioRef = ref<HTMLAudioElement | null>(null)
 * const { state, methods } = useMediaPlayer({ mediaRef: audioRef })
 *
 * // template:
 * // <audio ref="audioRef" src="…" />
 * ```
 *
 * @example Custom video player UI
 * ```vue
 * <script setup lang="ts">
 * import { useMediaPlayer } from 'origam/composables'
 * import { ref } from 'vue'
 *
 * const mediaRef = ref<HTMLVideoElement | null>(null)
 * const { state, methods } = useMediaPlayer({ mediaRef, muted: true })
 * </script>
 *
 * <template>
 *   <video ref="mediaRef" src="/demo.mp4" />
 *   <div class="controls">
 *     <button @click="methods.toggle()">
 *       {{ state.playing.value ? 'Pause' : 'Play' }}
 *     </button>
 *     <input
 *       type="range"
 *       :max="state.duration.value"
 *       :value="state.currentTime.value"
 *       @input="(e) => methods.seek(Number((e.target as HTMLInputElement).value))"
 *     />
 *     <button @click="methods.toggleMute()">
 *       {{ state.muted.value ? 'Unmute' : 'Mute' }}
 *     </button>
 *   </div>
 * </template>
 * ```
 */
export function useMediaPlayer (options: IUseMediaPlayerOptions = {}): {
    mediaRef: Ref<HTMLMediaElement | null>
    state: IMediaPlayerState
    methods: IMediaPlayerMethods
} {
    const mediaRef: Ref<HTMLMediaElement | null> = options.mediaRef ?? ref(null)

    const playing: Ref<boolean> = ref(false)
    const paused: Ref<boolean> = ref(true)
    const currentTime: Ref<number> = ref(0)
    const duration: Ref<number> = ref(NaN)
    const buffered: Ref<number> = ref(0)
    const volume: Ref<number> = ref(MEDIA_DEFAULT_VOLUME)
    /*********************************************************
     * `muted` seeds `false` rather than `Boolean(options.muted)` on
     * purpose — #661. `options.muted` may now be a getter/ref (ADR-005
     * lazy-read contract, see `IUseMediaPlayerOptions`), and this
     * top-level `ref()` initialiser still runs at the composable's own
     * setup time (too early for a themed default to have landed). The
     * placeholder is invisible in practice: `bind()` (below, called
     * from `onMounted`) immediately overwrites it from the live
     * `<audio>`/`<video>` element, which by then already reflects any
     * theme default via the element's own reactive `:muted` binding.
     ********************************************************/
    const muted: Ref<boolean> = ref(false)
    const ready: Ref<boolean> = ref(false)
    const loading: Ref<boolean> = ref(false)
    const error: Ref<MediaError | Error | null> = ref(null)
    /** Current playback rate. 1 = normal speed. */
    const playbackRate: Ref<number> = ref(MEDIA_DEFAULT_PLAYBACK_RATE)
    /** Remote Playback availability + connection state. Backed by the
     *  browser's `HTMLMediaElement.remote` (RemotePlayback API). */
    const remoteAvailable: Ref<boolean> = ref(false)
    const remoteState: Ref<'disconnected' | 'connecting' | 'connected'> = ref('disconnected')

    /*********************************************************
     * Imperative methods — every method either short-circuits when no
     * element is bound yet (defensive against an early call before the
     * `<video>` / `<audio>` mounts) or forwards to the native API.
     * Async methods swallow rejections into `error.value` so the
     * caller never has to wrap in try/catch.
     ********************************************************/
    const play = async (): Promise<void> => {
        const el = mediaRef.value
        if (!el) return
        try {
            await el.play()
        } catch (err) {
            error.value = err instanceof Error ? err : new Error(String(err))
        }
    }

    const pause = (): void => {
        mediaRef.value?.pause()
    }

    const toggle = async (): Promise<void> => {
        if (playing.value) pause()
        else await play()
    }

    const seek = (seconds: number): void => {
        const el = mediaRef.value
        if (!el) return
        const max = Number.isFinite(el.duration) ? el.duration : seconds
        el.currentTime = Math.max(0, Math.min(seconds, max))
    }

    const setVolume = (value: number): void => {
        const el = mediaRef.value
        if (!el) return
        const clamped = Math.max(MEDIA_MIN_VOLUME, Math.min(MEDIA_MAX_VOLUME, value))
        el.volume = clamped
        // Native browsers do NOT auto-unmute when you raise the volume
        // — they keep `muted=true` until the user toggles it. We mirror
        // that behaviour so the inline volume slider doesn't appear to
        // do nothing when the player is muted (and surface a UX hint
        // by clearing muted when the volume is raised from zero).
        if (clamped > MEDIA_MIN_VOLUME && el.muted) {
            el.muted = false
        }
    }

    const toggleMute = (): void => {
        const el = mediaRef.value
        if (!el) return
        el.muted = !el.muted
    }

    const load = (): void => {
        mediaRef.value?.load()
    }

    /** Jump backward by `seconds`, clamped to [0, duration]. */
    const skipBackward = (seconds: number): void => {
        const el = mediaRef.value
        if (!el) return
        seek(el.currentTime - seconds)
    }

    /** Jump forward by `seconds`, clamped to [0, duration]. */
    const skipForward = (seconds: number): void => {
        const el = mediaRef.value
        if (!el) return
        seek(el.currentTime + seconds)
    }

    /** Change the playback rate. Clamped to a sensible range so the
     *  consumer doesn't shoot themselves in the foot (negative rates
     *  reverse-play in some engines but are unsupported across the
     *  board; rates > 4 are typically inaudible). */
    const setPlaybackRate = (rate: number): void => {
        const el = mediaRef.value
        if (!el) return
        const clamped = Math.max(MEDIA_MIN_PLAYBACK_RATE, Math.min(MEDIA_MAX_PLAYBACK_RATE, rate))
        el.playbackRate = clamped
        // Sync state immediately (the native `ratechange` event fires
        // asynchronously and we want consumers to see the new value on
        // the next tick).
        playbackRate.value = clamped
    }

    /** Open the native cast/AirPlay picker via the Remote Playback API.
     *  Resolves silently if the API is missing or the user cancels. */
    const requestRemotePlayback = async (): Promise<void> => {
        const el = mediaRef.value as unknown as { remote?: { prompt?: () => Promise<void> } } | null
        if (!el?.remote?.prompt) return
        try {
            await el.remote.prompt()
        } catch (err) {
            // User dismissed the picker, or no devices found — neither
            // is an error worth surfacing in `error.value` (that ref is
            // reserved for media failures).
            if (err instanceof Error && err.name !== 'NotAllowedError' && err.name !== 'NotFoundError') {
                error.value = err
            }
        }
    }

    /** Force-disconnect the current Remote Playback session. No-op
     *  when no session is active. The standard `RemotePlayback`
     *  surface does not expose a programmatic `disconnect()`; pause
     *  is the closest portable contract — Safari + Chromium both
     *  drop the cast handshake when the underlying element stops
     *  playing for long enough. We use pause as a soft stop and let
     *  the OS-level UX handle the disconnect prompt. */
    const stopRemotePlayback = async (): Promise<void> => {
        const el = mediaRef.value
        if (!el) return
        try {
            el.pause()
        } catch (err) {
            error.value = err instanceof Error ? err : new Error(String(err))
        }
    }

    /*********************************************************
     * Listener bindings — installed in onMounted because we need the
     * element to exist, and the consumer might mount the element
     * AFTER the composable is invoked (typical flow: setup() calls
     * `useMediaPlayer()`, then the template renders the media tag).
     ********************************************************/
    const onPlay = () => {
        playing.value = true
        paused.value = false
    }
    const onPause = () => {
        playing.value = false
        paused.value = true
    }
    const onEnded = () => {
        playing.value = false
        paused.value = true
    }
    const onTimeUpdate = () => {
        const el = mediaRef.value
        if (!el) return
        currentTime.value = el.currentTime
        buffered.value = readBufferedEnd(el)
    }
    const onProgress = () => {
        const el = mediaRef.value
        if (!el) return
        buffered.value = readBufferedEnd(el)
    }
    const onVolumeChange = () => {
        const el = mediaRef.value
        if (!el) return
        volume.value = el.volume
        muted.value = el.muted
    }
    const onLoadedMetadata = () => {
        const el = mediaRef.value
        if (!el) return
        duration.value = el.duration
        ready.value = true
        loading.value = false
    }
    const onLoadStart = () => {
        loading.value = true
        error.value = null
    }
    const onCanPlay = () => {
        loading.value = false
    }
    const onWaiting = () => {
        loading.value = true
    }
    const onError = () => {
        loading.value = false
        const el = mediaRef.value
        if (el?.error) error.value = el.error
        else error.value = new Error(MEDIA_UNKNOWN_ERROR_MESSAGE)
    }
    const onRateChange = () => {
        const el = mediaRef.value
        if (!el) return
        playbackRate.value = el.playbackRate
    }
    // Remote Playback API — `connect` / `disconnect` / `connecting`
    // mirror the standard `RemotePlayback` events. `availability` is
    // tracked via `watchAvailability` so the consumer can hide the
    // cast button when no devices are reachable.
    let _remoteAvailabilityCallbackId: number | null = null
    const onRemoteConnecting = () => { remoteState.value = 'connecting' }
    const onRemoteConnect = () => { remoteState.value = 'connected' }
    const onRemoteDisconnect = () => { remoteState.value = 'disconnected' }

    const bind = (el: HTMLMediaElement): void => {
        el.addEventListener('play', onPlay)
        el.addEventListener('pause', onPause)
        el.addEventListener('ended', onEnded)
        el.addEventListener('timeupdate', onTimeUpdate)
        el.addEventListener('progress', onProgress)
        el.addEventListener('volumechange', onVolumeChange)
        el.addEventListener('loadedmetadata', onLoadedMetadata)
        el.addEventListener('loadstart', onLoadStart)
        el.addEventListener('canplay', onCanPlay)
        el.addEventListener('waiting', onWaiting)
        el.addEventListener('error', onError)
        el.addEventListener('ratechange', onRateChange)

        // Remote Playback API — observe device availability + connection
        // state. Both are optional features; we feature-detect and
        // silently skip if absent (Firefox desktop, e.g.).
        const remote = (el as unknown as { remote?: {
            state?: 'disconnected' | 'connecting' | 'connected'
            watchAvailability?: (cb: (available: boolean) => void) => Promise<number>
            addEventListener?: (type: string, listener: EventListener) => void
        } }).remote
        if (remote) {
            if (remote.state) remoteState.value = remote.state
            remote.addEventListener?.('connecting', onRemoteConnecting)
            remote.addEventListener?.('connect', onRemoteConnect)
            remote.addEventListener?.('disconnect', onRemoteDisconnect)
            if (typeof remote.watchAvailability === 'function') {
                remote.watchAvailability((available) => { remoteAvailable.value = available })
                    .then((id) => { _remoteAvailabilityCallbackId = id })
                    .catch(() => { /* not supported on this device, leave false */ })
            }
        }

        // Hydrate the initial state from whatever the element already
        // has — typical reason: SSR rendered the media tag with src
        // and the browser pre-fetched metadata before our composable
        // attached.
        volume.value = el.volume
        muted.value = el.muted || Boolean(toValue(options.muted))
        paused.value = el.paused
        playing.value = !el.paused
        if (Number.isFinite(el.duration)) {
            duration.value = el.duration
            ready.value = true
        }

        // Apply autoplay — but only when the OS hasn't asked for
        // reduced motion. The native `autoplay` attribute is set on
        // the element by the host component when this flag is true,
        // so we don't need to call `play()` ourselves; the branch is
        // here to log a one-time warning that the consumer's intent
        // was overridden.
        if (toValue(options.autoplay) && prefersReducedMotion()) {
            console.warn(MEDIA_AUTOPLAY_SUPPRESSED_WARNING)
        }
    }

    const unbind = (el: HTMLMediaElement): void => {
        el.removeEventListener('play', onPlay)
        el.removeEventListener('pause', onPause)
        el.removeEventListener('ended', onEnded)
        el.removeEventListener('timeupdate', onTimeUpdate)
        el.removeEventListener('progress', onProgress)
        el.removeEventListener('volumechange', onVolumeChange)
        el.removeEventListener('loadedmetadata', onLoadedMetadata)
        el.removeEventListener('loadstart', onLoadStart)
        el.removeEventListener('canplay', onCanPlay)
        el.removeEventListener('waiting', onWaiting)
        el.removeEventListener('error', onError)
        el.removeEventListener('ratechange', onRateChange)

        const remote = (el as unknown as { remote?: {
            removeEventListener?: (type: string, listener: EventListener) => void
            cancelWatchAvailability?: (id: number) => Promise<void>
        } }).remote
        if (remote) {
            remote.removeEventListener?.('connecting', onRemoteConnecting)
            remote.removeEventListener?.('connect', onRemoteConnect)
            remote.removeEventListener?.('disconnect', onRemoteDisconnect)
            if (_remoteAvailabilityCallbackId != null && typeof remote.cancelWatchAvailability === 'function') {
                remote.cancelWatchAvailability(_remoteAvailabilityCallbackId).catch(noop)
                _remoteAvailabilityCallbackId = null
            }
        }
    }

    onMounted(() => {
        const el = mediaRef.value
        if (el) bind(el)
    })

    onBeforeUnmount(() => {
        const el = mediaRef.value
        if (el) unbind(el)
    })

    return {
        mediaRef,
        state: {
            playing,
            paused,
            currentTime,
            duration,
            buffered,
            volume,
            muted,
            ready,
            loading,
            error,
            playbackRate,
            remoteAvailable,
            remoteState
        },
        methods: {
            play,
            pause,
            toggle,
            seek,
            setVolume,
            toggleMute,
            load,
            skipBackward,
            skipForward,
            setPlaybackRate,
            requestRemotePlayback,
            stopRemotePlayback
        }
    }
}

/**
 * Reduced-motion check exported for the host components — kept here
 * so the single source of truth for "should autoplay run?" stays in
 * the composable, even when the decision is made by the SFC at
 * attribute resolution time (i.e. before the composable's onMounted
 * has fired).
 *
 * @example
 * ```ts
 * import { shouldSuppressAutoplay } from 'origam/composables'
 *
 * // true when the user asked for reduced motion: skip autoplay in that case.
 * const autoplay = (requested: boolean) => requested && !shouldSuppressAutoplay()
 * ```
 */
export function shouldSuppressAutoplay (): boolean {
    return prefersReducedMotion()
}

/**
 * Default preload value re-exported so the host components can mirror
 * it in `withDefaults()` without duplicating the literal string.
 * Inline-literal-only constraint on `withDefaults` does not apply here
 * because the SFC inlines the literal at the call-site and only uses
 * this constant in JSDoc.
 */
