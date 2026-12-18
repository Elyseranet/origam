import { ref, type Ref } from 'vue'

import { useMediaPlayer } from '../Media/use-media-player.composable'

import type { IAudioPlayerMethods, IAudioPlayerState, IUseOrigamAudioPlayerOptions } from '../../interfaces/Audio/audio-player.interface'

/**
 * Headless audio player: a typed wrapper around `useMediaPlayer` that exposes a typed
 * `audioRef` (`HTMLAudioElement`) and reserves a stable home for future audio-specific
 * features such as waveform analysis or Web Audio wiring.
 *
 * Headless audio player composable. Today this is a trivial wrapper
 * around `useMediaPlayer` — `HTMLAudioElement` does not expose any
 * extra state or method beyond the media-shared baseline (no
 * fullscreen, no picture-in-picture). The wrapper exists so:
 *
 *  - Consumers get a typed `audioRef` (instead of the generic
 *    `mediaRef: HTMLMediaElement`) at the call site.
 *  - Future audio-specific extensions (waveform analysis,
 *    frequency-domain visualisations, Web Audio AnalyserNode wiring,
 *    AudioWorklet pipes) have a stable home that can grow without
 *    breaking consumer imports.
 *
 * @example
 * ```ts
 * const audioRef = ref<HTMLAudioElement | null>(null)
 * const { state, methods } = useAudioPlayer({ audioRef })
 *
 * // template:
 * // <audio ref="audioRef" src="…" />
 * ```
 *
 * @example Minimal headless audio player
 * ```vue
 * <script setup lang="ts">
 * import { useAudioPlayer } from 'origam/composables'
 *
 * const { audioRef, state, methods } = useAudioPlayer({ autoplay: false })
 * </script>
 *
 * <template>
 *   <audio ref="audioRef" src="/track.mp3" />
 *   <button @click="methods.toggle()">
 *     {{ state.playing.value ? 'Pause' : 'Play' }}
 *   </button>
 *   <span>{{ state.currentTime.value.toFixed(1) }} / {{ state.duration.value.toFixed(1) }}s</span>
 * </template>
 * ```
 */
export function useAudioPlayer (options: IUseOrigamAudioPlayerOptions = {}): {
    audioRef: Ref<HTMLAudioElement | null>
    state: IAudioPlayerState
    methods: IAudioPlayerMethods
} {
    const audioRef: Ref<HTMLAudioElement | null> = options.audioRef ?? ref(null)

    const { state, methods } = useMediaPlayer({
        autoplay: options.autoplay,
        muted: options.muted,
        loop: options.loop,
        preload: options.preload,
        mediaRef: audioRef as unknown as Ref<HTMLMediaElement | null>
    })

    return {
        audioRef,
        state,
        methods
    }
}
