export enum ALIGN {
    START = 'start',
    END = 'end',
    CENTER = 'center',
    BASELINE = 'baseline',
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
    LEFT = 'left',
    CENTER = 'center',
    RIGHT = 'right'
}
