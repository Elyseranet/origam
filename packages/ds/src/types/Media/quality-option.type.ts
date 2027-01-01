/*********************************************************
 * TQualityOption
 *
 * @description
 * One choice of the quality menu of a media player: its identifier, label and
 * optional source. `quality` is the
 * identifier sent by `quality-change` (`'1080p'`), `label` the text of the menu; `src` and `type` (MIME type)
 * are not read by the controller, they are for the parent.
 *
 * @remarks
 * Shared by `OrigamVideo` and `OrigamMediaController`, hence `types/Media/`
 * rather than one component's folder; not `Commons/` because it is media
 * specific.
 ********************************************************/
export type TQualityOption = {
    /** Stable identifier exposed via `quality-change` (e.g. `"1080p"`). */
    quality: string
    /** Human-readable label shown in the menu. */
    label: string
    /** Optional source URL — only used when the parent wants to embed
     *  it inside the option for a one-shot swap. The Controller never
     *  reads this field; consumers do. */
    src?: string
    /** Optional MIME type — same rationale as `src`. */
    type?: string
}
