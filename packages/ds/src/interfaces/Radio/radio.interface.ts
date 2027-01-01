import type { TRadioActiveProps } from '../../types/Radio/radio.type'
import type { IAdjacentSlots } from '../Commons/adjacent.interface'
import type { IBorderProps } from '../Commons/border.interface'
import type {
    IClickLabelEmits,
    ICommonsComponentEmits,
    ICommonsComponentProps
} from '../Commons/commons.interface'
import type { IColorProps } from '../Commons/color.interface'
import type { IDensityProps } from '../Commons/density.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type { IFocusEmits } from '../Commons/focus.interface'
import type { IHoverProps } from '../Commons/hover.interface'
import type { IInputProps } from '../Input/input.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRadioBtnProps } from './radio-btn.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'
import type { ISelectionControlSlots } from '../SelectionControl/selection-control.interface'
import type { TIcon } from '../../types/Icon/icon.type'

export interface IRadioProps extends ICommonsComponentProps, IInputProps, IRadioBtnProps, IDensityProps, IPaddingProps, IMarginProps, IRoundedProps, IColorProps, IBorderProps, IElevationProps, TRadioActiveProps, IHoverProps {

}

/** Emits fired by `<OrigamRadio>` — v-model + focus + label click. */
export interface IRadioEmits extends ICommonsComponentEmits, IFocusEmits, IClickLabelEmits {}

/** Slot signatures for `<OrigamRadio>` — the wrapping `<OrigamInput>`'s
 *  chrome (`default` / `details` / `messages` / `message`, plus
 *  `prepend` / `append`) and the nested `<OrigamRadioBtn>`'s own
 *  `input` / `label` slots, forwarded straight through. */
export interface IRadioSlots extends IAdjacentSlots {
    /*********************************************************
     * default
     *
     * @description
     * Content of the control. At input level it receives the id and state of the
     * input; inside the button it receives nothing.
     *
     * @remarks
     * The same slot is forwarded unscoped into `<OrigamRadioBtn>`, hence
     * the optional parameter.
     ********************************************************/
    default?: (data?: { id: string, messagesId: string, isDisabled: boolean, isReadonly: boolean, isValid: boolean | undefined }) => any
    /*********************************************************
     * input
     *
     * @description
     * Replaces the radio input; receives its model, icon and props.
     ********************************************************/
    input?: (data: { props: any, icon?: TIcon, model: any }) => any
    /*********************************************************
     * label
     *
     * @description
     * Replaces the label.
     ********************************************************/
    label?: ISelectionControlSlots['label']
    /*********************************************************
     * details
     *
     * @description
     * Replaces the details area under the control.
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
}
