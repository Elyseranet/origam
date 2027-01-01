/*********************************************************
 * VIDEO_TRACK_KIND
 *
 * @description
 * `kind` values of the WebVTT `<track>` elements of `<OrigamVideo>`: captions,
 * subtitles, descriptions or chapters.
 ********************************************************/
export enum VIDEO_TRACK_KIND {
    CAPTIONS = 'captions',
    SUBTITLES = 'subtitles',
    DESCRIPTIONS = 'descriptions',
    CHAPTERS = 'chapters'
}
