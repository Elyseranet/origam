export enum BORDER_STYLE {
    /*********************************************************
     * NONE
     *
     * @description
     * No border is drawn.
     ********************************************************/
    NONE = 'none',
    /*********************************************************
     * HIDDEN
     *
     * @description
     * Border hidden — same as none but takes precedence in table border-collapse.
     ********************************************************/
    HIDDEN = 'hidden',
    /*********************************************************
     * DOTTED
     *
     * @description
     * A series of rounded dots.
     ********************************************************/
    DOTTED = 'dotted',
    /*********************************************************
     * DASHED
     *
     * @description
     * A series of short dashes.
     ********************************************************/
    DASHED = 'dashed',
    /*********************************************************
     * SOLID
     *
     * @description
     * A single solid line.
     ********************************************************/
    SOLID = 'solid',
    /*********************************************************
     * DOUBLE
     *
     * @description
     * Two parallel solid lines.
     ********************************************************/
    DOUBLE = 'double',
    /*********************************************************
     * GROOVE
     *
     * @description
     * A carved-in grooved effect.
     ********************************************************/
    GROOVE = 'groove',
    /*********************************************************
     * RIDGE
     *
     * @description
     * A raised ridge effect — opposite of groove.
     ********************************************************/
    RIDGE = 'ridge',
    /*********************************************************
     * INSET
     *
     * @description
     * Makes the element appear embedded in the page.
     ********************************************************/
    INSET = 'inset',
    /*********************************************************
     * OUTSET
     *
     * @description
     * Makes the element appear to protrude from the page.
     ********************************************************/
    OUTSET = 'outset'
}

/**
 * CSS logical border axes (`border-block` / `border-inline`), as opposed
 * to the PHYSICAL per-side directions (`BLOCK` + `INLINE` in
 * `anchor.enum.ts` = top/bottom/left/right).
 */
export enum BORDER_LOGICAL_AXIS {
    /*********************************************************
     * BLOCK
     *
     * @description
     * Block axis: both `border-block` sides.
     ********************************************************/
    BLOCK = 'block',
    /*********************************************************
     * INLINE
     *
     * @description
     * Inline axis: both `border-inline` sides.
     ********************************************************/
    INLINE = 'inline'
}
