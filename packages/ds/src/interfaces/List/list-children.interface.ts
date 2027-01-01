import type { IListGroupActivatorSlotProps } from './list-group.interface'
import type { TListItemType } from '../../types/List/list-item.type'

export interface IListItemChildren {
    items: Array<IInternalListItemChildren>
    returnObject?: boolean
    /*****************************************************
     * hiddenFrom
     *
     * @description
     * Index from which rows are collapsed.
     ****************************************************/
    hiddenFrom?: number
}

export interface IInternalListItemChildren<T = any> extends IInternalListItem<T> {
    type?: TListItemType
}

export interface IInternalListItem<T = any> extends IInternalItem<T> {
    title?: string
    props?: {
        [key: string]: any
        title?: string
        value?: any
    }
    children?: Array<IInternalListItem<T>>
}

export interface IInternalItem<T = any> {
    value?: any
    raw: T
}

/*********************************************************
 * IListChildrenEmits
 *
 * @description
 * `<OrigamListChildren>` emits nothing of its own — it is a pure
 * recursive renderer over `items`, delegating divider/subheader/group/
 * item chrome to child DS components.
 ********************************************************/
export interface IListChildrenEmits {}

/** Slot signatures for `<OrigamListChildren>`. `divider` / `subheader` /
 *  `group` / `item` all forward the same `{ itemProps }` shape — the
 *  resolved item's `props` bag, spread onto whichever DS component
 *  renders that row. */
export interface IListChildrenSlots<T = any> {
    /*****************************************************
     * default
     *
     * @description
     * Replaces all rows.
     ****************************************************/
    default?: () => any
    /*****************************************************
     * children
     *
     * @description
     * Replaces each row wrapper; receives the item and its index.
     ****************************************************/
    children?: (data: { item: IInternalListItemChildren<T>, index: number }) => any
    /*****************************************************
     * divider
     *
     * @description
     * Replaces divider rows.
     ****************************************************/
    divider?: (data: { itemProps: IInternalListItem<T>['props'] }) => any
    /*****************************************************
     * subheader
     *
     * @description
     * Replaces subheader rows.
     ****************************************************/
    subheader?: (data: { itemProps: IInternalListItem<T>['props'] }) => any
    /*****************************************************
     * subheaderTitle
     *
     * @description
     * Replaces the title of subheader rows.
     ****************************************************/
    subheaderTitle?: (data: { title?: string }) => any
    /*****************************************************
     * group
     *
     * @description
     * Replaces group rows.
     ****************************************************/
    group?: (data: { itemProps: IInternalListItem<T>['props'] }) => any
    /*****************************************************
     * groupActivator
     *
     * @description
     * Replaces the row that opens and closes a group.
     ****************************************************/
    groupActivator?: (data: IListGroupActivatorSlotProps) => any
    /*****************************************************
     * item
     *
     * @description
     * Replaces item rows.
     ****************************************************/
    item?: (data: { itemProps: IInternalListItem<T>['props'] }) => any
}
