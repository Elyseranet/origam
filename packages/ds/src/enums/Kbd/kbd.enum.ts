/*********************************************************
 * KBD_VARIANT
 *
 * @description
 * Visual variants of `<OrigamKbd>`: filled, outlined or tonal.
 *
 * @remarks
 * Narrower than the Commons `VARIANT` enum on purpose: the keycap
 * supports these three treatments only.
 ********************************************************/
export enum KBD_VARIANT {
    /** Filled background. */
    FILLED = 'filled',
    /** Border without fill. */
    OUTLINED = 'outlined',
    /** Light tint. */
    TONAL = 'tonal'
}
