export enum ALIGN {
    /*********************************************************
     * START
     *
     * @description
     * Align items to the start of the cross axis.
     ********************************************************/
    START = 'start',
    /*********************************************************
     * END
     *
     * @description
     * Align items to the end of the cross axis.
     ********************************************************/
    END = 'end',
    /*********************************************************
     * CENTER
     *
     * @description
     * Center items on the cross axis.
     ********************************************************/
    CENTER = 'center',
    /*********************************************************
     * BASELINE
     *
     * @description
     * Align items along their text baseline.
     ********************************************************/
    BASELINE = 'baseline',
    /*********************************************************
     * STRETCH
     *
     * @description
     * Stretch items to fill the cross axis.
     ********************************************************/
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
    /*********************************************************
     * LEFT
     *
     * @description
     * Left aligned.
     ********************************************************/
    LEFT = 'left',
    /*********************************************************
     * CENTER
     *
     * @description
     * Centred.
     ********************************************************/
    CENTER = 'center',
    /*********************************************************
     * RIGHT
     *
     * @description
     * Right aligned.
     ********************************************************/
    RIGHT = 'right'
}
