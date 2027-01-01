export enum BORDER_STYLE {
    /** No border is drawn. */
    NONE = 'none',
    /** Border hidden — same as none but takes precedence in table border-collapse. */
    HIDDEN = 'hidden',
    /** A series of rounded dots. */
    DOTTED = 'dotted',
    /** A series of short dashes. */
    DASHED = 'dashed',
    /** A single solid line. */
    SOLID = 'solid',
    /** Two parallel solid lines. */
    DOUBLE = 'double',
    /** A carved-in grooved effect. */
    GROOVE = 'groove',
    /** A raised ridge effect — opposite of groove. */
    RIDGE = 'ridge',
    /** Makes the element appear embedded in the page. */
    INSET = 'inset',
    /** Makes the element appear to protrude from the page. */
    OUTSET = 'outset'
}

/**
 * CSS logical border axes (`border-block` / `border-inline`), as opposed
 * to the PHYSICAL per-side directions (`BLOCK` + `INLINE` in
 * `anchor.enum.ts` = top/bottom/left/right).
 */
export enum BORDER_LOGICAL_AXIS {
    /** Block axis: both `border-block` sides. */
    BLOCK = 'block',
    /** Inline axis: both `border-inline` sides. */
    INLINE = 'inline'
}
