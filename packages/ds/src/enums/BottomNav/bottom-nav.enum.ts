/**
 * Horizontal placement of the bottom navigation bar when it does not span
 * the full width (e.g. a custom `width`). Maps to inline-start / centred /
 * inline-end alignment within the layout region.
 *
 * Strict subset of `ALIGN` (Commons) — `baseline` / `stretch` have no
 * meaning for a bar placement, so this stays its own enum rather than
 * a re-export, but its members derive from `ALIGN`'s values instead of
 * redeclaring the strings.
 */
export enum BOTTOM_NAV_POSITION {
    /*********************************************************
     * START
     *
     * @description
     * Align the bottom nav to the inline-start (left in LTR) of the layout region.
     ********************************************************/
    START = 'start',
    /*********************************************************
     * CENTER
     *
     * @description
     * Center the bottom nav horizontally in the layout region.
     ********************************************************/
    CENTER = 'center',
    /*********************************************************
     * END
     *
     * @description
     * Align the bottom nav to the inline-end (right in LTR) of the layout region.
     ********************************************************/
    END = 'end'
}
