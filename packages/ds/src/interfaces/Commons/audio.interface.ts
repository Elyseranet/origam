/**
 * Props for the low-level Commons `useAudio` composable (frequency
 * analyser + play-on-flag wiring). Renamed from the legacy
 * `IAudioProps` symbol to avoid collision with the canonical
 * `IAudioProps` of `<OrigamAudio>` (`src/interfaces/Audio/`).
 */
export interface IUseAudioProps {
    /*********************************************************
     * audio
     *
     * @description
     * URL of the audio file.
     ********************************************************/
    audio?: string
    /*********************************************************
     * playAudio
     *
     * @description
     * Starts playback when `true`, stops it when `false`.
     ********************************************************/
    playAudio?: boolean
}
