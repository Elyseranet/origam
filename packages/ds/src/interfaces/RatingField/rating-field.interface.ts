import type { TRatingFieldLabelProps } from '../../types/RatingField/rating-field.type'
import type { IAdjacentSlots } from '../Commons/adjacent.interface'
import type {
    ICommonsComponentEmits,
    ITagProps
} from '../Commons/commons.interface'
import type { IInputProps } from '../Input/input.interface'
import type { IRippleProps } from '../Commons/ripple.interface'

import type { TBlock } from '../../types/Commons/anchor.type'
import type { TIcon } from '../../types/Icon/icon.type'

/*********************************************************
 * IRatingFieldProps
 *
 * @description
 * `label` is the text of the field's own `<origam-label>`, rendered above
 * the star row (`OrigamRatingField.vue`, `<origam-label :text="label">`).
 *
 * @description
 * It is declared HERE since the `label` that used to arrive through
 * `IInputProps → IValidationProps` was removed: a validation mixin carries
 * no display surface, and `<OrigamInput>` — the one component built from
 * that mixin alone — renders no label at all. `ILabelProps` below
 * contributes `text`, which is `<OrigamLabel>`'s OWN prop, not this
 * field's.
 ********************************************************/
export interface IRatingFieldProps extends IInputProps, IRippleProps, ITagProps, TRatingFieldLabelProps {
    name?: string
    /*********************************************************
     * label
     *
     * @description
     * Label shown above the stars.
     ********************************************************/
    label?: string
    itemAriaLabel?: string
    clearable?: boolean
    disabled?: boolean
    emptyIcon?: TIcon
    fullIcon?: TIcon
    halfIncrements?: boolean
    hover?: boolean
    length?: number | string
    readonly?: boolean
    modelValue?: number | string
    itemLabels?: Array<string>
    itemLabelPosition?: TBlock
}

/** Emits fired by `<OrigamRatingField>` — v-model on the rating value. */
export interface IRatingFieldEmits extends ICommonsComponentEmits {}

/*********************************************************
 * IRatingFieldSlots
 *
 * @description
 * Slots of `<OrigamRatingField>`: the input chrome, the field label and the
 * per-item labels.
 ********************************************************/
export interface IRatingFieldSlots extends IAdjacentSlots {
    /*********************************************************
     * default
     *
     * @description
     * Content of the input; receives its id and state.
     ********************************************************/
    default?: (data: { id: string, messagesId: string, isDisabled: boolean, isReadonly: boolean, isValid: boolean | undefined }) => any
    /*********************************************************
     * label
     *
     * @description
     * Replaces the field label.
     ********************************************************/
    label?: () => any
    /*********************************************************
     * itemLabel
     *
     * @description
     * Replaces the label of every item; receives `label` (from `itemLabels`) and
     * `index`.
     ********************************************************/
    itemLabel?: (data: { label?: string, index: number }) => any
    /*********************************************************
     * details
     *
     * @description
     * Replaces the details area under the field.
     ********************************************************/
    details?: (props: any) => any
    /*********************************************************
     * messages
     *
     * @description
     * Replaces the list of validation and hint messages.
     ********************************************************/
    messages?: (data: { hasMessages: boolean, messages: Array<string> | Record<string, string> }) => any
    /*********************************************************
     * message
     *
     * @description
     * Replaces the rendering of each message.
     ********************************************************/
    message?: (data: { message: any }) => any
    [key: `itemLabel.${number}`]: ((data: { label?: string, index: number }) => any) | undefined
}
