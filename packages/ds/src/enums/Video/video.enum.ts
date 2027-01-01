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
    /*********************************************************
     * CAPTIONS
     *
     * @description
     * Captions: dialogue and sounds.
     ********************************************************/
    CAPTIONS = 'captions',
    /*********************************************************
     * SUBTITLES
     *
     * @description
     * Subtitles, usually a translation.
     ********************************************************/
    SUBTITLES = 'subtitles',
    /*********************************************************
     * DESCRIPTIONS
     *
     * @description
     * Text description of the picture.
     ********************************************************/
    DESCRIPTIONS = 'descriptions',
    /*********************************************************
     * CHAPTERS
     *
     * @description
     * Chapter titles, for navigation.
     ********************************************************/
    CHAPTERS = 'chapters'
}
