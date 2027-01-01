import type { ICommonsComponentProps } from '../Commons/commons.interface'

/*********************************************************
 * IAudioWaveformProps
 *
 * @description
 * Props of `<OrigamAudioWaveform>`, the decorative peak bars painted behind the audio
 * scrubber.
 *
 * @remarks
 * It owns no audio state and reads no media element: the parent computes
 * `progress`. Decorative, so it must never throw on malformed input.
 ********************************************************/
export interface IAudioWaveformProps extends ICommonsComponentProps {
    /*********************************************************
     * peaks
     *
     * @description
     * Peak amplitudes between 0 and 1. Values outside the range are clamped, invalid
     * ones count as 0, and an empty array renders nothing.
     ********************************************************/
    peaks?: readonly number[]
    /*********************************************************
     * progress
     *
     * @description
     * Playback position in percent: bars up to it are drawn as active. Default `0`.
     ********************************************************/
    progress?: number
}
