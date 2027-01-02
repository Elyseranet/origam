import { SLIDER_FIELD_TYPE } from '../../enums/SliderField/slider-field.enum'
import OrigamSliderField from '../../components/SliderField/OrigamSliderField.vue'

/**
 * Kind of `<OrigamSliderField>`. Drives the rendering path:
 * - `'field'`  → wrapped in `<origam-input>` (label, messages, …).
 * - `'timer'`  → bare wrapper, sober video-scrubber look.
 * - `'audio'`  → bare wrapper + waveform background painted from `peaks`.
 *
 * Default is `'field'` (no behavioural break vs. Phase 1).
 */
export type TSliderFieldType = `${SLIDER_FIELD_TYPE}`

/*********************************************************
 * TSliderFieldNumeric
 *
 * @description
 * Raw numeric prop as received (`min` / `max` / `step`): a number, a numeric string, or nothing.
 ********************************************************/
export type TSliderFieldNumeric =
    /*********************************************************
     * string
     *
     * @description
     * A number written as a string.
     ********************************************************/
    string |
    /*********************************************************
     * number
     *
     * @description
     * A number.
     ********************************************************/
    number | null | undefined

export type TAlways = boolean | 'always'

/*********************************************************
 * TSliderFieldValue
 *
 * @description
 * Value of a slider: one value, or an array of values for a range.
 ********************************************************/
export type TSliderFieldValue =
    /*********************************************************
     * number
     *
     * @description
     * A single value.
     ********************************************************/
    number |
    /*********************************************************
     * string
     *
     * @description
     * A single value as a string.
     ********************************************************/
    string |
    /*********************************************************
     * Array<number>
     *
     * @description
     * Several values.
     ********************************************************/
    Array<number> |
    /*********************************************************
     * Array<string>
     *
     * @description
     * Several values as strings.
     ********************************************************/
    Array<string>

/*********************************************************
 * TSliderData
 *
 * @description
 * A slider value.
 ********************************************************/
export type TSliderData = {
    value: number
}

/*********************************************************
 * TTick
 *
 * @description
 * Tick of a slider track: its value, position and optional label.
 ********************************************************/
export type TTick = {
    value: number
    position: number
    label?: string
}

/*********************************************************
 * TOrigamSliderField
 *
 * @description
 * Instance type of `<OrigamSliderField>`, for typing a template ref.
 ********************************************************/
export type TOrigamSliderField = InstanceType<typeof OrigamSliderField>
