/*********************************************************
 * VIDEO_TRACK_KIND
 *
 * @description
 * `kind` values of the WebVTT `<track>` elements of `<OrigamVideo>`: captions,
 * subtitles, descriptions or chapters.
 *
 * @remarks
 * The fifth spec value, `metadata`, is intentionally out of scope.
 ********************************************************/
export enum VIDEO_TRACK_KIND {
    /** Captions: dialogue and sounds. */
    CAPTIONS = 'captions',
    /** Subtitles, usually a translation. */
    SUBTITLES = 'subtitles',
    /** Text description of the picture. */
    DESCRIPTIONS = 'descriptions',
    /** Chapter titles, for navigation. */
    CHAPTERS = 'chapters'
}
