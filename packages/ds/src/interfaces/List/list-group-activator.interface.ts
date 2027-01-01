import type {
    ICommonsComponentProps,
    ITagProps
} from '../Commons/commons.interface'

export interface IListActivatorProps extends ICommonsComponentProps, ITagProps {

}

/*********************************************************
 * IListActivatorEmits
 *
 * @description
 * `<OrigamListGroupActivator>` emits nothing of its own — it's a
 * transparent chrome wrapper around the `default` slot; the actual
 * toggle click is handled/emitted by the parent `<OrigamListGroup>`.
 ********************************************************/
export interface IListActivatorEmits {}

/*********************************************************
 * IListActivatorSlots
 *
 * @description
 * Slot signatures for `<OrigamListGroupActivator>`.
 ********************************************************/
export interface IListActivatorSlots {
    /*****************************************************
     * default
     *
     * @description
     * Activator content.
     ****************************************************/
    default?: () => any
}
