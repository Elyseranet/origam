import type { IAdjacentSlots } from '../Commons/adjacent.interface'
import type { IChipProps } from '../Chip/chip.interface'
import type { ICommonsComponentEmits } from '../Commons/commons.interface'
import type { IFieldSlots } from '../Field/field.interface'
import type { IMenuProps } from '../Menu/menu.interface'
import type { ITextFieldProps } from '../TextField/text-field.interface'
import type { ITransitionComponentProps } from '../Commons/transition-component.interface'

/*********************************************************
 * IDatePickerFieldProps
 *
 * @description
 * Props of `<OrigamDatePickerField>`: a text field that opens a date picker
 * in a menu.
 ********************************************************/
export interface IDatePickerFieldProps extends ITextFieldProps, ITransitionComponentProps {
    /*****************************************************
     * menu
     *
     * @description
     * Whether the picker menu is open (`v-model:menu`).
     ****************************************************/
    menu?: boolean,
    /*****************************************************
     * menuProps
     *
     * @description
     * Extra props for the menu that holds the picker.
     ****************************************************/
    menuProps?: IMenuProps,
    /*****************************************************
     * range
     *
     * @description
     * Selects a date range instead of a single date.
     ****************************************************/
    range?: boolean
    /*****************************************************
     * multiple
     *
     * @description
     * Allows selecting several dates.
     ****************************************************/
    multiple?: boolean
    /*****************************************************
     * openOnClear
     *
     * @description
     * Opens the menu after the field is cleared.
     ****************************************************/
    openOnClear?: boolean
    /*****************************************************
     * closeOnSelect
     *
     * @description
     * Closes the menu once a date is picked (default `true`); ignored with
     * `multiple` or `range`.
     ****************************************************/
    closeOnSelect?: boolean
    /*****************************************************
     * chipProps
     *
     * @description
     * Extra props for the selected-date chips.
     ****************************************************/
    chipProps?: IChipProps
    /*****************************************************
     * closableChips
     *
     * @description
     * Adds a close button to the selected-date chips.
     ****************************************************/
    closableChips?: boolean
}

/*********************************************************
 * IDatePickerFieldEmits
 *
 * @description
 * Emits fired by `<OrigamDatePickerField>` — both are `useVModel`
 * relays (`modelValue` selection, `menu` open state), not literal
 * `emit(...)` calls in the component body.
 ********************************************************/
export interface IDatePickerFieldEmits extends ICommonsComponentEmits {
    /*********************************************************
     * update:menu
     *
     * @description
     * The menu was opened or closed.
     ********************************************************/
    (e: 'update:menu', value: boolean): void
}

/** Slot signatures for `<OrigamDatePickerField>` — the field chrome
 *  slots (`IFieldSlots` minus its scoped `default`, since this field
 *  renders its own selection markup instead) plus `prepend` / `append`
 *  (`IAdjacentSlots`) and the date-selection overrides. */
export interface IDatePickerFieldSlots extends Omit<IFieldSlots, 'default'>, IAdjacentSlots {
    /** Overrides the formatted range text (`range` mode, single-select display). */
    rangeSelection?: () => any
    /** Overrides one selected-date chip (`multiple` mode). */
    chip?: (data: { item: string, index: number, props: Record<string, unknown> }) => any
    /** Overrides a single selected-date's text representation. */
    selection?: () => any
}
