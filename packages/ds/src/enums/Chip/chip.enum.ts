/*********************************************************
 * CHIP_VARIANT
 *
 * @description
 * Visual variants of `<OrigamChip>`: flat, tonal, outlined, text or status.
 ********************************************************/
export enum CHIP_VARIANT {
    /** Filled chip. */
    FLAT = 'flat',
    /** Light tint of the colour. */
    TONAL = 'tonal',
    /** Border without fill. */
    OUTLINED = 'outlined',
    /** Text only, without fill or border. */
    TEXT = 'text',
    /** Typography preset for a status label. */
    STATUS = 'status'
}
