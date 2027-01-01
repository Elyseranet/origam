import type { TCheckboxGroupInheritedProps } from '../../types/Checkbox/checkbox-group.type'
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

/*********************************************************
 * ICheckboxGroupProps
 *
 * @description
 * Props of `<OrigamCheckboxGroup>`, the checkbox counterpart of `<OrigamRadioGroup>`:
 * it allows several selected values, since `multiple` defaults to `true`.
 *
 * @remarks
 * `IRadioGroupProps` omits `multiple` and the radio group hardcodes
 * it to `false`; here it is kept. `multiple={false}` stays valid and
 * gives an exclusive choice made of checkboxes.
 ********************************************************/
export interface ICheckboxGroupProps extends ICommonsComponentProps, TCheckboxGroupInheritedProps, IPaddingProps, IMarginProps, IBorderProps, IRoundedProps, IElevationProps, IInputProps, Partial<ISelectionControlGroupProps> {

}

/*********************************************************
 * ICheckboxGroupEmits
 *
 * @description
 * Emits fired by `<OrigamCheckboxGroup>` — v-model of the selected values.
 *
 * @description
 * ⛔ Declared from the start, and that is deliberate. `<OrigamRadioGroup>`
 * shipped with NO `emits` option at all while binding
 * `useVModel(props, 'modelValue')` as `v-model` on three children. Vue stays
 * SILENT in that case — its warning only fires when a component HAS an
 * `emits` option that omits the event, never when it has none. The
 * observable symptom was `onUpdate:modelValue` stuck in `$attrs`, re-applied
 * onto `<origam-input>` by the `rootAttrs` spread: the consumer's handler ran
 * TWICE PER SELECTION. Proven at runtime in
 * `packages/tests/TU/origam/relay-emits-declaration.spec.ts`.
 ********************************************************/
export interface ICheckboxGroupEmits extends ICommonsComponentEmits {}

/*********************************************************
 * ICheckboxGroupSlots
 *
 * @description
 * Slot signatures for `<OrigamCheckboxGroup>`.
 *
 * @description
 * `item` reuses the same `{id, messagesId, isDisabled, isReadonly, isValid}`
 * scope as `default` — NOT the individual item being rendered. The template
 * forwards the outer `<OrigamInput>` scope unchanged, exactly as
 * `<OrigamRadioGroup>` does; documenting it here so the asymmetry with the
 * `#item` name is not mistaken for a bug.
 ********************************************************/
export interface ICheckboxGroupSlots {
    /*********************************************************
     * default
     *
     * @description
     * The checkboxes of the group. Receives the input state: ids, disabled, read-only
     * and validity.
     ********************************************************/
    default?: (data: { id: string, messagesId: string, isDisabled: boolean, isReadonly: boolean, isValid: boolean | undefined }) => any
    /*********************************************************
     * label
     *
     * @description
     * Replaces the label of the group. Receives `label` and `required`.
     ********************************************************/
    label?: (data: { label?: string, required?: boolean }) => any
    /*********************************************************
     * item
     *
     * @description
     * Receives the same group state as `default`, not one item.
     ********************************************************/
    item?: (data: { id: string, messagesId: string, isDisabled: boolean, isReadonly: boolean, isValid: boolean | undefined }) => any
}
