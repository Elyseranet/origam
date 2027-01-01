import type { TRadioGroupInheritedProps } from '../../types/Radio/radio-group.type'
import type { IBorderProps } from '../Commons/border.interface'
import type {
    ICommonsComponentEmits,
    ICommonsComponentProps
} from '../Commons/commons.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type { IInputProps } from '../Input/input.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'
import type { ISelectionControlGroupProps } from '../SelectionControl/selection-control-group.interface'

export interface IRadioGroupProps extends ICommonsComponentProps, TRadioGroupInheritedProps, IPaddingProps, IMarginProps, IBorderProps, IRoundedProps, IElevationProps, IInputProps, Partial<Omit<ISelectionControlGroupProps, 'multiple'>> {
    /**
     * Segmented look: the radios sit side by side in one bordered track, the
     * radio glyph is hidden and the checked segment is filled.
     *
     * @remarks
     * A layout discriminant, not a `variant` preset. CSS only
     * (`:has(:checked)`); the native radio input stays.
     */
    segmented?: boolean
}

/** Emits fired by `<OrigamRadioGroup>` — v-model de la valeur choisie. */
export interface IRadioGroupEmits extends ICommonsComponentEmits {}

/** Slot signatures for `<OrigamRadioGroup>`. `item` reuses the same
 *  `{id, messagesId, isDisabled, isReadonly, isValid}` scope as
 *  `default` (NOT the individual `item` being rendered — the template
 *  forwards the outer `<OrigamInput>` scope unchanged). */
export interface IRadioGroupSlots {
    /** Radios of the group; receives the id and state of the input. */
    default?: (data: { id: string, messagesId: string, isDisabled: boolean, isReadonly: boolean, isValid: boolean | undefined }) => any
    /** Replaces the group label; receives `label` and `required`. */
    label?: (data: { label?: string, required?: boolean }) => any
    /**
     * Replaces the rendering of each item; receives the id and state of the
     * input, not the item.
     */
    item?: (data: { id: string, messagesId: string, isDisabled: boolean, isReadonly: boolean, isValid: boolean | undefined }) => any
}
