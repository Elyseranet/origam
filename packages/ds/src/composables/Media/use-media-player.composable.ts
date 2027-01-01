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

/*********************************************************
 * readBufferedEnd
 *
 * @description
 * `TimeRanges` can hold several separate chunks. A progress bar only needs the
 * end of the last one.
 ********************************************************/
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
    /*********************************************************
     * playbackRate
     *
     * @description
     * 1 is the normal speed.
     ********************************************************/
    const playbackRate: Ref<number> = ref(MEDIA_DEFAULT_PLAYBACK_RATE)
    /*********************************************************
     * remoteAvailable and remoteState
     *
     * @description
     * Availability and state of the Remote Playback API
     * (`HTMLMediaElement.remote`).
     ********************************************************/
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
        /*********************************************************
         * Unmuting
         *
         * @description
         * Browsers keep `muted` when the volume goes up. It is cleared here,
         * otherwise the volume slider would seem to do nothing.
         ********************************************************/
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

    /*********************************************************
     * skipBackward
     *
     * @description
     * Clamped to the start of the media.
     ********************************************************/
    const skipBackward = (seconds: number): void => {
        const el = mediaRef.value
        if (!el) return
        seek(el.currentTime - seconds)
    }

    /*********************************************************
     * skipForward
     *
     * @description
     * Clamped to the duration.
     ********************************************************/
    const skipForward = (seconds: number): void => {
        const el = mediaRef.value
        if (!el) return
        seek(el.currentTime + seconds)
    }

    /*********************************************************
     * setPlaybackRate
     *
     * @description
     * Clamped to a usable range: negative rates are not supported everywhere,
     * and very fast ones are inaudible.
     ********************************************************/
    const setPlaybackRate = (rate: number): void => {
        const el = mediaRef.value
        if (!el) return
        const clamped = Math.max(MEDIA_MIN_PLAYBACK_RATE, Math.min(MEDIA_MAX_PLAYBACK_RATE, rate))
        el.playbackRate = clamped
        /*********************************************************
         * Immediate value
         *
         * @description
         * The native `ratechange` event is asynchronous, so the ref is set at
         * once.
         ********************************************************/
        playbackRate.value = clamped
    }

    /*********************************************************
     * requestRemotePlayback
     *
     * @description
     * Opens the native cast or AirPlay picker. Does nothing when the API is
     * missing or the user cancels.
     ********************************************************/
    const requestRemotePlayback = async (): Promise<void> => {
        const el = mediaRef.value as unknown as { remote?: { prompt?: () => Promise<void> } } | null
        if (!el?.remote?.prompt) return
        try {
            await el.remote.prompt()
        } catch (err) {
            /*********************************************************
             * Picker dismissed
             *
             * @description
             * Neither a cancel nor the absence of devices is an error:
             * `error.value` is kept for media failures.
             ********************************************************/
            if (err instanceof Error && err.name !== 'NotAllowedError' && err.name !== 'NotFoundError') {
                error.value = err
            }
        }
    }

    /*********************************************************
     * stopRemotePlayback
     *
     * @description
     * The API has no `disconnect()`. Pausing is the closest portable
     * equivalent, and the system handles the disconnection itself.
     ********************************************************/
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
    /*********************************************************
     * Remote Playback listeners
     *
     * @description
     * They mirror the native events. Availability is watched too, so the cast
     * button can be hidden when no device is reachable.
     ********************************************************/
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

        /*********************************************************
         * Optional API
         *
         * @description
         * Skipped when the browser lacks it.
         ********************************************************/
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
                    .catch(() => {
                        /*********************************************************
                         * Not supported
                         *
                         * @description
                         * The device cannot watch availability: the ref stays `false`.
                         ********************************************************/
                    })
            }
        }

        /*********************************************************
         * Initial state
         *
         * @description
         * The browser may have loaded the metadata of a server-rendered tag
         * before this composable attached.
         ********************************************************/
        volume.value = el.volume
        muted.value = el.muted || Boolean(toValue(options.muted))
        paused.value = el.paused
        playing.value = !el.paused
        if (Number.isFinite(el.duration)) {
            duration.value = el.duration
            ready.value = true
        }

        /*********************************************************
         * Autoplay and reduced motion
         *
         * @description
         * The host component sets the native `autoplay` attribute, so `play()`
         * is not called here. This branch only warns that the request was
         * overridden.
         ********************************************************/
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

