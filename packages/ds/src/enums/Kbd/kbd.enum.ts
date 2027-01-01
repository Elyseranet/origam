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
    /*********************************************************
     * FILLED
     *
     * @description
     * Filled background.
     ********************************************************/
    FILLED = 'filled',
    /*********************************************************
     * OUTLINED
     *
     * @description
     * Border without fill.
     ********************************************************/
    OUTLINED = 'outlined',
    /*********************************************************
     * TONAL
     *
     * @description
     * Light tint.
     ********************************************************/
    TONAL = 'tonal'
}
