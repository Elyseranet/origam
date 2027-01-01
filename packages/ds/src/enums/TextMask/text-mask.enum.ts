/*********************************************************
 * TEXT_MASK_ANIMATION
 *
 * @description
 * Animation of the background painted inside the text of `<OrigamTextMask>`:
 * pan, rotate, pulse or zoom.
 ********************************************************/
export enum TEXT_MASK_ANIMATION {
    /** The background moves across the text. */
    PAN = 'pan',
    /** The background rotates. */
    ROTATE = 'rotate',
    /** The background pulses. */
    PULSE = 'pulse',
    /** The background zooms. */
    ZOOM = 'zoom'
}
