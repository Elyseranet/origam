import type {
    ICommonsComponentProps,
    ITagProps
} from '../Commons/commons.interface'
import type { IGroupItemProps } from '../Commons/group.interface'

/*********************************************************
 * IItemGroupItemProps
 *
 * @description
 * Props for `<OrigamItemGroupItem>` — a single registered item inside the group.
 * Named `IItemGroupItemProps` to avoid collision with the existing
 * `IItemProps` in `Commons/item.interface.ts` (the data-normalisation
 * mixin shared by List/Select/Menu — unrelated to this component
 * despite the name overlap).
 *
 * @description
 * `tag` shadowed locally — see the note on `IItemGroupProps`.
 ********************************************************/
export interface IItemGroupItemProps extends ICommonsComponentProps, ITagProps, IGroupItemProps {
}

/*********************************************************
 * IItemGroupItemEmits
 *
 * @description
 * Events of `<OrigamItemGroupItem>`: `group:selected` whenever its selection
 * state changes.
 *
 * @remarks
 * Emitted by `useGroupItem` on the calling component instance, each
 * time the group toggles this item.
 ********************************************************/
export interface IItemGroupItemEmits {
    /*********************************************************
     * group:selected
     *
     * @description
     * The item was selected or unselected in its group.
     ********************************************************/
    (e: 'group:selected', value: { value: boolean }): void
}

/*********************************************************
 * IItemGroupItemSlotProps
 *
 * @description
 * Scope forwarded to `<OrigamItemGroupItem>`'s `default` slot — the resolved
 * selection state from the enclosing `<OrigamItemGroup>`.
 ********************************************************/
export interface IItemGroupItemSlotProps {
    /*****************************************************
     * isSelected
     *
     * @description
     * Whether the item is selected.
     ****************************************************/
    isSelected: boolean
    /*****************************************************
     * selectedClass
     *
     * @description
     * Classes to apply while selected.
     ****************************************************/
    selectedClass: Array<string | undefined> | false
    /*****************************************************
     * toggle
     *
     * @description
     * Toggles the selection of the item.
     ****************************************************/
    toggle: () => void
    /*****************************************************
     * select
     *
     * @description
     * Selects or unselects the item.
     ****************************************************/
    select: (value: boolean) => void
    /*****************************************************
     * value
     *
     * @description
     * Value of the item in the group.
     ****************************************************/
    value: unknown
    /*****************************************************
     * disabled
     *
     * @description
     * Whether the item is disabled.
     ****************************************************/
    disabled: boolean | undefined
}

/*********************************************************
 * IItemGroupItemSlots
 *
 * @description
 * Slot signatures for `<OrigamItemGroupItem>`.
 ********************************************************/
export interface IItemGroupItemSlots {
    /*****************************************************
     * default
     *
     * @description
     * Content of the item; receives its selection state and actions.
     ****************************************************/
    default?: (data: IItemGroupItemSlotProps) => any
}
