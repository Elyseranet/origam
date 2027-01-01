/*********************************************************
 * IConfigMenuItem
 *
 * @description
 * One row of the `<OrigamMediaController>` settings menu (playback speed,
 * quality, subtitles, download). Internal shape, not exported.
 *
 * @remarks
 * Deliberately not re-exported from `interfaces/index.ts`: only
 * `OrigamMediaController.vue` consumes it.
 ********************************************************/
export interface IConfigMenuItem {
    /*********************************************************
     * title
     *
     * @description
     * Label of the row.
     ********************************************************/
    title: string
    /*********************************************************
     * appendText
     *
     * @description
     * Text shown at the end of the row, such as the current speed or quality.
     ********************************************************/
    appendText?: string
    /*********************************************************
     * prependIcon
     *
     * @description
     * Icon shown before the label.
     ********************************************************/
    prependIcon?: string
    /*********************************************************
     * key
     *
     * @description
     * Unique identifier of the row.
     ********************************************************/
    key: string
    /*********************************************************
     * value
     *
     * @description
     * Value applied when the row is picked, such as a playback rate.
     ********************************************************/
    value?: string | number
    /*********************************************************
     * children
     *
     * @description
     * Rows of the sub-menu opened by this row.
     ********************************************************/
    children?: Array<IConfigMenuItem>
    /*********************************************************
     * onClick
     *
     * @description
     * Called when the row is clicked.
     ********************************************************/
    onClick?: (event: MouseEvent) => void
    /*********************************************************
     * link
     *
     * @description
     * Marks the row as clickable.
     ********************************************************/
    link?: boolean
    /*********************************************************
     * href
     *
     * @description
     * URL the row links to, used by the download row.
     ********************************************************/
    href?: string
    /*********************************************************
     * download
     *
     * @description
     * `download` attribute of the link: a file name, or `true` to keep the
     * server name.
     ********************************************************/
    download?: string | boolean
    /*********************************************************
     * rel
     *
     * @description
     * `rel` attribute of the link.
     ********************************************************/
    rel?: string
    /*********************************************************
     * target
     *
     * @description
     * `target` attribute of the link.
     ********************************************************/
    target?: string
}
