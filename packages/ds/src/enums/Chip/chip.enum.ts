/*********************************************************
 * CHIP_VARIANT
 *
 * @description
 * Visual variants of `<OrigamChip>`: flat, tonal, outlined, text or status.
 ********************************************************/
export enum CHIP_VARIANT {
    /*********************************************************
     * FLAT
     *
     * @description
     * Filled chip.
     ********************************************************/
    FLAT = 'flat',
    /*********************************************************
     * TONAL
     *
     * @description
     * Light tint of the colour.
     ********************************************************/
    TONAL = 'tonal',
    /*********************************************************
     * OUTLINED
     *
     * @description
     * Border without fill.
     ********************************************************/
    OUTLINED = 'outlined',
    /*********************************************************
     * TEXT
     *
     * @description
     * Text only, without fill or border.
     ********************************************************/
    TEXT = 'text',
    /*********************************************************
     * STATUS
     *
     * @description
     * Typography preset for a status label.
     ********************************************************/
    STATUS = 'status'
}
