import {
    ref,
    type Ref,
    toValue,
    watch
} from 'vue'

import { WAVEFORM_DEFAULT_BINS } from '../../consts/Audio/audio.const'

import type { IUseWaveformOptions } from '../../interfaces/Audio/audio-player.interface'

/*********************************************************
 * downsamplePeaks
 *
 * @description
 * Keeps the largest absolute amplitude of each bucket, in a single pass. ⛔ Not
 * an RMS: `max` gives a punchier waveform, closer to what "loud" means to the
 * listener.
 ********************************************************/
function downsamplePeaks (channel: Float32Array, bins: number): Array<number> {
    const samplesPerBin = Math.max(1, Math.floor(channel.length / bins))
    const out: Array<number> = new Array(bins)
    for (let bin = 0; bin < bins; bin++) {
        const start = bin * samplesPerBin
        const end = Math.min(start + samplesPerBin, channel.length)
        let peak = 0
        for (let i = start; i < end; i++) {
            const value = Math.abs(channel[i] ?? 0)
            if (value > peak) peak = value
        }
        out[bin] = peak
    }
    return out
}

/*********************************************************
 * normalisePeaks
 *
 * @description
 * The loudest bucket becomes 1, so a quiet recording and a loud one render at
 * the same height.
 ********************************************************/
function normalisePeaks (out: Array<number>): Array<number> {
    let maxPeak = 0
    for (const value of out) if (value > maxPeak) maxPeak = value
    if (maxPeak > 0) {
        for (let i = 0; i < out.length; i++) out[i] = out[i] / maxPeak
    }
    return out
}

/**
 * Headless waveform composable. Decodes the audio referenced by
 * `srcRef`, downsamples it to `bins` peaks (default 200), and exposes
 * the resulting array as a reactive ref. The composable is SSR-safe
 * (every `window` / `AudioContext` access is guarded) and recomputes
 * automatically whenever the source URL changes.
 *
 * Algorithm:
 * 1. `fetch(src)` → `ArrayBuffer`.
 * 2. `OfflineAudioContext.decodeAudioData(buffer)` → `AudioBuffer`.
 * 3. Read channel 0 samples via `buffer.getChannelData(0)`.
 * 4. Walk the samples in `bins` buckets; for each bucket, keep the
 *    maximum absolute amplitude and normalise to `[0, 1]`.
 *
 * Channel 0 is enough for a thumbnail-grade visual — combining left
 * and right channels (RMS / max) would cost twice the memory for a
 * difference invisible at 200-bin resolution.
 *
 * @example
 * ```ts
 * const src = ref('/track.mp3')
 * const { peaks, isComputing, error } = useWaveform(src, { bins: 200 })
 * ```
 *
 * @example Waveform thumbnail for a playlist track
 * ```vue
 * <script setup lang="ts">
 * import { useWaveform } from 'origam/composables'
 * import { ref } from 'vue'
 *
 * const src = ref('/tracks/song.mp3')
 * const { peaks, isComputing, error } = useWaveform(src, { bins: 80 })
 * </script>
 *
 * <template>
 *   <div v-if="isComputing" class="skeleton" />
 *   <div v-else-if="error" class="error">Failed to load waveform</div>
 *   <svg v-else viewBox="0 0 80 32" width="160" height="32">
 *     <rect
 *       v-for="(peak, i) in peaks"
 *       :key="i"
 *       :x="i * 2"
 *       y="0"
 *       width="1"
 *       :height="peak * 32"
 *     />
 *   </svg>
 * </template>
 * ```
 */
export function useWaveform (
    srcRef: Ref<string | undefined | null>,
    options: IUseWaveformOptions = {}
): {
    peaks: Ref<Array<number>>
    isComputing: Ref<boolean>
    error: Ref<Error | null>
    compute: () => Promise<void>
} {
    const bins = options.bins ?? WAVEFORM_DEFAULT_BINS

    const peaks: Ref<Array<number>> = ref([])
    const isComputing: Ref<boolean> = ref(false)
    const error: Ref<Error | null> = ref(null)

    /*********************************************************
     * resolveOfflineCtor
     *
     * @description
     * jsdom has no Web Audio, and older Safari only exposes the prefixed
     * constructor. ⛔ Resolved here and not at module load, so that the
     * composable can be imported during SSR.
     ********************************************************/
    function resolveOfflineCtor (): typeof OfflineAudioContext | null {
        if (typeof window === 'undefined') return null
        const win = window as unknown as {
            OfflineAudioContext?: typeof OfflineAudioContext
            webkitOfflineAudioContext?: typeof OfflineAudioContext
        }
        return win.OfflineAudioContext ?? win.webkitOfflineAudioContext ?? null
    }

    /*********************************************************
     * compute
     *
     * @description
     * Downloads and decodes the source, then exposes one peak per bucket.
     * Errors go to `error.value` instead of being thrown, so the consumer can
     * render a fallback.
     ********************************************************/
    async function compute (): Promise<void> {
        const src = srcRef.value
        peaks.value = []
        error.value = null
        if (!src) return
        if (typeof fetch === 'undefined') return

        const Ctor = resolveOfflineCtor()
        if (!Ctor) {
            error.value = new Error('OfflineAudioContext is not supported in this environment.')
            return
        }

        isComputing.value = true
        try {
            const response = await fetch(src, {
                credentials: toValue(options.crossOrigin) === 'use-credentials' ? 'include' : 'same-origin',
                /*********************************************************
                 * Bytes only
                 *
                 * @description
                 * The player and the decoder can then share the same cache
                 * entry.
                 ********************************************************/
                cache: 'force-cache'
            })
            if (!response.ok) {
                throw new Error(`Failed to fetch audio (HTTP ${response.status}).`)
            }
            const buffer = await response.arrayBuffer()

            /*********************************************************
             * OfflineAudioContext
             *
             * @description
             * It wants a sample rate up front. 44 100 Hz suits most streams,
             * and the decoded buffer keeps its own rate anyway.
             ********************************************************/
            const ctx = new Ctor(1, 44_100, 44_100)
            /*********************************************************
             * Old Safari
             *
             * @description
             * Before 14.1, `decodeAudioData` takes callbacks and returns no
             * promise. The wrapper covers both forms.
             ********************************************************/
            const audio = await decodeWithFallback(ctx, buffer)

            peaks.value = normalisePeaks(downsamplePeaks(audio.getChannelData(0), bins))
        } catch (err) {
            error.value = err instanceof Error ? err : new Error(String(err))
        } finally {
            isComputing.value = false
        }
    }

    /*********************************************************
     * Source change
     *
     * @description
     * Immediate, so the first paint already computes. Not debounced: the
     * source is usually a stable URL, and `force-cache` bounds the cost of a
     * wasted decode.
     ********************************************************/
    watch(srcRef, () => { void compute() }, { immediate: true })

    return { peaks, isComputing, error, compute }
}

/*********************************************************
 * decodeWithFallback
 *
 * @description
 * Returns a promise for both signatures of `decodeAudioData`.
 ********************************************************/
function decodeWithFallback (
    ctx: OfflineAudioContext,
    buffer: ArrayBuffer
): Promise<AudioBuffer> {
    return new Promise<AudioBuffer>((resolve, reject) => {
        /*********************************************************
         * Either form
         *
         * @description
         * The modern call returns a promise, which is chained. When it returns
         * nothing, the callbacks have already been used and settle the
         * promise.
         ********************************************************/
        const maybePromise = ctx.decodeAudioData(buffer, resolve, reject) as unknown as Promise<AudioBuffer> | undefined
        if (maybePromise && typeof maybePromise.then === 'function') {
            maybePromise.then(resolve, reject)
        }
    })
}
