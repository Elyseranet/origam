/**
 * Well-known bottom-sheet snap-point ids understood by `<OrigamSheet>`
 * (`swipeable + side="bottom"`) out of the box.
 *
 * `TSheetSnapId` widens this set with `TAnyString` so brand
 * integrations can add their own rungs without forking — the enum only
 * names the ones the component ships defaults for.
 */
export enum SHEET_SNAP_ID {
    /*********************************************************
     * CLOSED
     *
     * @description
     * Closed sheet, height 0.
     ********************************************************/
    CLOSED = 'closed',
    /*********************************************************
     * PEEK
     *
     * @description
     * Preview height, 120px by default.
     ********************************************************/
    PEEK = 'peek',
    /*********************************************************
     * HALF
     *
     * @description
     * Half height, 50vh by default.
     ********************************************************/
    HALF = 'half',
    /*********************************************************
     * FULL
     *
     * @description
     * Full height, 90vh by default.
     ********************************************************/
    FULL = 'full'
}
