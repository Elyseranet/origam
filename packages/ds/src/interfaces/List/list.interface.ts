import type { IBorderProps } from '../Commons/border.interface'
import type {
    IBgColorProps,
    IColorProps
} from '../Commons/color.interface'
import type {
    ICommonsComponentProps,
    ITagProps
} from '../Commons/commons.interface'
import type { IDensityProps } from '../Commons/density.interface'
import type { IDimensionProps } from '../Commons/dimension.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type {
    IInternalListItem,
    IInternalListItemChildren
} from './list-children.interface'
import type { IItemProps } from '../Commons/item.interface'
import type { IListGroupActivatorSlotProps } from './list-group.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { INestedProps } from '../Commons/nested.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'
import type { ISizeProps } from '../Commons/size.interface'

import type { TGridGap } from '../../types/Grid/grid.type'
import type { TGridTracks } from '../Grid/grid.interface'
import type { TLines } from '../../types/List/list.type'

/**
 * `size` is a FORWARDING prop on the list: the root paints nothing from it,
 * it is pushed down to every descendant `<origam-list-item>` through the
 * defaults provider (same channel as `density` / `color` / `bgColor`), where
 * it drives the row height scale. It exists so a container that owns a size
 * — a `<origam-select>` dropdown, a sized `<origam-menu>` — can keep its
 * popup rows on the same vertical scale as its control.
 */
export interface IListProps extends ITagProps, ICommonsComponentProps, IElevationProps, IBorderProps, IDensityProps, ISizeProps, IRoundedProps, IDimensionProps, INestedProps, IItemProps, IColorProps, IBgColorProps, IPaddingProps, IMarginProps {
    activeClass?: string
    disabled?: boolean
    /*********************************************************
     * expandIcon
     *
     * @description
     * Icon of a closed group of the list.
     ********************************************************/
    expandIcon?: string
    /*********************************************************
     * collapseIcon
     *
     * @description
     * Icon of an open group of the list.
     ********************************************************/
    collapseIcon?: string
    /*****************************************************
     * lines
     *
     * @description
     * Adds an `origam-list--{value}-line` class to the list (default `one`).
     ****************************************************/
    lines?: TLines
    /*****************************************************
     * slim
     *
     * @description
     * Uses the narrower slim layout.
     ****************************************************/
    slim?: boolean
    /*****************************************************
     * nav
     *
     * @description
     * Styles the rows as navigation entries.
     ****************************************************/
    nav?: boolean
    /*****************************************************
     * itemType
     *
     * @description
     * Key of each item in `items` that gives its row type (default `type`).
     ****************************************************/
    itemType?: string
    /*****************************************************
     * limit
     *
     * @description
     * Number of rows shown while collapsed, for lists built from `items`; adds a
     * show all toggle.
     *
     * @remarks
     * Only the `items` path, since slotted children cannot be counted. The
     * list is then wrapped in a frame with the toggle after it, and hidden
     * rows stay in the DOM (`display: none`); without `limit` the DOM is
     * unchanged.
     ****************************************************/
    limit?: number
    /*****************************************************
     * expanded
     *
     * @description
     * Whether a limited list shows all its rows (`v-model:expanded`).
     ****************************************************/
    expanded?: boolean
    /*****************************************************
     * columns
     *
     * @description
     * Lays the rows out in grid columns, with the same values as
     * `<origam-grid>`.
     ****************************************************/
    columns?: TGridTracks
    /*****************************************************
     * gap
     *
     * @description
     * Gap between rows and columns of the grid layout.
     ****************************************************/
    gap?: TGridGap
}

/** Emits fired by `<OrigamList>` — selection / open state propagation and
 *  user-driven click events on items. */
export interface IListEmits {
    /*********************************************************
     * update:selected
     *
     * @description
     * Emitted when the selected items change.
     ********************************************************/
    (e: 'update:selected', value: Array<unknown>): void
    /*********************************************************
     * update:opened
     *
     * @description
     * Emitted when open groups change.
     ********************************************************/
    (e: 'update:opened', value: Array<unknown>): void
    /*********************************************************
     * click:open
     *
     * @description
     * Fired when the user clicks a group activator to open/close a group.
     ********************************************************/
    (e: 'click:open', value: { id: unknown, value: boolean, path: Array<unknown> }): void
    /*********************************************************
     * update:expanded
     *
     * @description
     * The expanded state changed.
     ********************************************************/
    (e: 'update:expanded', value: boolean): void
    /*********************************************************
     * click:select
     *
     * @description
     * Fired when the user clicks a selectable item.
     ********************************************************/
    (e: 'click:select', value: { id: unknown, value: boolean, path: Array<unknown> }): void
}

/*********************************************************
 * IListShowAllSlotProps
 *
 * @description
 * Scope of the `show-all` slot of a list with a `limit`.
 ********************************************************/
export interface IListShowAllSlotProps {
    /*****************************************************
     * expanded
     *
     * @description
     * Whether all rows are shown.
     ****************************************************/
    expanded: boolean
    /*****************************************************
     * toggle
     *
     * @description
     * Expands or collapses the list.
     ****************************************************/
    toggle: () => void
    /*****************************************************
     * hiddenCount
     *
     * @description
     * Number of rows hidden while collapsed.
     ****************************************************/
    hiddenCount: number
    /*****************************************************
     * total
     *
     * @description
     * Total number of rows.
     ****************************************************/
    total: number
    /*****************************************************
     * controls
     *
     * @description
     * Id of the list, for `aria-controls`.
     ****************************************************/
    controls: string
}

/*********************************************************
 * IListSlots
 *
 * @description
 * Slots of `<OrigamList>`. All but `default` and `show-all` are forwarded to
 * the rows built from `items`.
 *
 * @remarks
 * `divider`, `subheader`, `group` and `item` receive `itemProps` spread as
 * the scope (`v-bind="itemProps"`, not wrapped in an object); `childrenItem`
 * mirrors the `children` slot of `OrigamListChildren`.
 ********************************************************/
export interface IListSlots {
    /*****************************************************
     * show-all
     *
     * @description
     * Replaces the show all toggle of a list with a `limit`.
     ****************************************************/
    'show-all'?: (data: IListShowAllSlotProps) => any
    /*****************************************************
     * default
     *
     * @description
     * Replaces the rows of the list.
     ****************************************************/
    default?: () => any
    /*****************************************************
     * childrenItem
     *
     * @description
     * Replaces each row wrapper; receives the item and its index.
     ****************************************************/
    childrenItem?: (data: { item: IInternalListItemChildren, index: number }) => any
    /*****************************************************
     * divider
     *
     * @description
     * Replaces divider rows.
     ****************************************************/
    divider?: (props: IInternalListItem['props']) => any
    /*****************************************************
     * subheader
     *
     * @description
     * Replaces subheader rows.
     ****************************************************/
    subheader?: (props: IInternalListItem['props']) => any
    /*****************************************************
     * group
     *
     * @description
     * Replaces group rows.
     ****************************************************/
    group?: (props: IInternalListItem['props']) => any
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
    item?: (props: IInternalListItem['props']) => any
}
