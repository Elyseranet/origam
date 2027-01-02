export enum ALIGN {
    /** Align items to the start of the cross axis. */
    START = 'start',
    /** Align items to the end of the cross axis. */
    END = 'end',
    /** Center items on the cross axis. */
    CENTER = 'center',
    /** Align items along their text baseline. */
    BASELINE = 'baseline',
    /** Stretch items to fill the cross axis. */
    STRETCH = 'stretch'
}

/*********************************************************
 * TEXT_ALIGN
 *
 * @description
 * Physical text alignment values (left, center, right), as opposed to the
 * logical box alignment of `ALIGN` (start, end, …).
 *
 * @remarks
 * The two vocabularies are not interchangeable. `OrigamBlockquote` takes the
 * full set, `OrigamEmptyState` only `left` / `center` (`TEmptyStateAlign`).
 ********************************************************/
export enum TEXT_ALIGN {
    /** Left aligned. */
    LEFT = 'left',
    /** Centred. */
    CENTER = 'center',
    /** Right aligned. */
    RIGHT = 'right'
}
