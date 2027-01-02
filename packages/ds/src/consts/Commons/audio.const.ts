import { AUDIO_LAYOUT, COVER_POSITION } from '../../enums/Commons/audio.enum'
import { POSITION } from '../../enums/Commons/position.enum'

/*********************************************************
 * WAVEFORM_DEFAULT_BINS
 *
 * @description
 * Default number of waveform peaks (`bins`) produced by `useWaveform`.
 * 200 is the sweet spot between visual density (one pixel per peak on
 * a 200 px-wide waveform) and decode cost (~5 ms on a 30 s mp3).
 ********************************************************/
export const WAVEFORM_DEFAULT_BINS = 200

/*********************************************************
 * AUDIO_ANALYSER_FFT_SIZE
 *
 * @description
 * FFT window size handed to the `AnalyserNode` built by `useAudio`.
 *
 * @description
 * Must be a power of two between 32 and 32768 (Web Audio spec). 256
 * yields `frequencyBinCount === 128` usable bins — enough resolution for
 * the visualiser bars while keeping one `getByteFrequencyData` call per
 * animation frame cheap.
 ********************************************************/
export const AUDIO_ANALYSER_FFT_SIZE = 256

/*********************************************************
 * AUDIO_DEFAULTS
 *
 * @description
 * Canonical defaults for `<OrigamAudio>` — exported for story-side
 * iteration and consumer reference. **Never** referenced from
 * `withDefaults()` itself (the Vue SFC compiler only resolves inline
 * literals there, cf. CLAUDE.md rule).
 ********************************************************/
export const AUDIO_DEFAULTS = {
    tag: 'div',
    /*********************************************************
     * layout
     *
     * @description
     * Default player layout: expanded.
     ********************************************************/
    layout: AUDIO_LAYOUT.EXPANDED,
    coverPosition: COVER_POSITION.LEFT,
    position: POSITION.RELATIVE,
    autoplay: false,
    muted: false,
    loop: false,
    preload: 'metadata',
    controls: 'custom',
    /*********************************************************
     * playbackRates
     *
     * @description
     * Playback speeds offered by default, from 0.5x to 2x.
     ********************************************************/
    playbackRates: [0.5, 0.75, 1, 1.25, 1.5, 2] as ReadonlyArray<number>,
    playbackRate: 1,
    allowRemotePlayback: false,
    downloadable: false,
    waveform: false,
    waveformColor: 'currentColor'
} as const

/*********************************************************
 * Default audio icons
 *
 * @description
 * SVG paths from @mdi/js 7.4.47 (Apache-2.0), see ATTRIBUTION.md. Embedded so the
 * icons show without the MDI font (#2098).
 ********************************************************/
export const AUDIO_ALERT_CIRCLE_ICON = 'M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z'
export const AUDIO_LOADING_ICON = 'M12,4V2A10,10 0 0,0 2,12H4A8,8 0 0,1 12,4Z'
