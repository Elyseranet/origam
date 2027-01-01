/*********************************************************
 * TEXT_MASK_ANIMATION
 *
 * @description
 * Animation of the background painted inside the text of `<OrigamTextMask>`:
 * pan, rotate, pulse or zoom.
 ********************************************************/
export enum TEXT_MASK_ANIMATION {
    /*********************************************************
     * PAN
     *
     * @description
     * The background moves across the text.
     ********************************************************/
    PAN = 'pan',
    /*********************************************************
     * ROTATE
     *
     * @description
     * The background rotates.
     ********************************************************/
    ROTATE = 'rotate',
    /*********************************************************
     * PULSE
     *
     * @description
     * The background pulses.
     ********************************************************/
    PULSE = 'pulse',
    /*********************************************************
     * ZOOM
     *
     * @description
     * The background zooms.
     ********************************************************/
    ZOOM = 'zoom'
}
