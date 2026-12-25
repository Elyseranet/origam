/*********************************************************
 * RADIO_GROUP_TRACK_PROP_REGEX
 *
 * @description
 * Props a segmented RadioGroup applies to its track (or checked segment) instead of the whole field (#1127).
 ********************************************************/
export const RADIO_GROUP_TRACK_PROP_REGEX = /^(color|bgColor|elevation|border|rounded)/

/*********************************************************
 * RADIO_GROUP_CHECKED_TOKENS
 *
 * @description
 * CSS declarations of a colour prop → the segmented tokens of the checked segment.
 ********************************************************/
export const RADIO_GROUP_CHECKED_TOKENS = {
    'background-color': '--origam-radio-group__segment---background-color-checked',
    'background-image': '--origam-radio-group__segment---background-image-checked',
    color: '--origam-radio-group__segment---color-checked'
} as const

/*********************************************************
 * RADIO_GROUP_TRACK_TOKENS
 *
 * @description
 * The track is painted directly; only the text of its unchecked segments goes through a token.
 ********************************************************/
export const RADIO_GROUP_TRACK_TOKENS = {
    color: '--origam-radio-group__segment---color'
} as const
