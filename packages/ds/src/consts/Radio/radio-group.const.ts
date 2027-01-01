/*********************************************************
 * RADIO_GROUP_TRACK_PROP_REGEX
 *
 * @description
 * Matches the props a segmented RadioGroup applies to its track or
 * checked segment rather than to the whole field.
 ********************************************************/
export const RADIO_GROUP_TRACK_PROP_REGEX = /^(color|bgColor|elevation|border|rounded)/

/*********************************************************
 * RADIO_GROUP_CHECKED_TOKENS
 *
 * @description
 * Maps CSS color declarations to the CSS variables of the checked
 * segment of a segmented RadioGroup.
 ********************************************************/
export const RADIO_GROUP_CHECKED_TOKENS = {
    /*********************************************************
     * 'background-color'
     *
     * @description
     * Variable for the background color of the checked segment.
     ********************************************************/
    'background-color': '--origam-radio-group__segment---background-color-checked',
    /*********************************************************
     * 'background-image'
     *
     * @description
     * Variable for the background image of the checked segment.
     ********************************************************/
    'background-image': '--origam-radio-group__segment---background-image-checked',
    /*********************************************************
     * color
     *
     * @description
     * Variable for the text color of the checked segment.
     ********************************************************/
    color: '--origam-radio-group__segment---color-checked'
} as const

/*********************************************************
 * RADIO_GROUP_TRACK_TOKENS
 *
 * @description
 * CSS variable used for the text color of the unchecked segments of
 * a segmented RadioGroup.
 ********************************************************/
export const RADIO_GROUP_TRACK_TOKENS = {
    /*********************************************************
     * color
     *
     * @description
     * Variable for the text color of unchecked segments.
     ********************************************************/
    color: '--origam-radio-group__segment---color'
} as const
