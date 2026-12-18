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
    expandIcon?: string
    collapseIcon?: string
    lines?: TLines
    slim?: boolean
    nav?: boolean
    itemType?: string
    /*********************************************************
     * limit / expanded / columns / gap (#1171, #1170)
     *
     * @description
     * `limit` = rows shown while collapsed (`items` path only: slotted children cannot be counted). It wraps the list in a frame and renders a toggle AFTER the list; hidden rows stay in the DOM (`display: none`). Without it the DOM is unchanged.
     * @description
     * `expanded` = `v-model:expanded`. `columns` / `gap` = same shapes as `<origam-grid>`: rows laid out in a grid.
     ********************************************************/
    limit?: number
    expanded?: boolean
    columns?: TGridTracks
    gap?: TGridGap
}

/** Emits fired by `<OrigamList>` — selection / open state propagation and
 *  user-driven click events on items. */
export interface IListEmits {
    (e: 'update:selected', value: Array<unknown>): void
    (e: 'update:opened', value: Array<unknown>): void
    (e: 'click:open', value: { id: unknown, value: boolean, path: Array<unknown> }): void
    (e: 'update:expanded', value: boolean): void
    (e: 'click:select', value: { id: unknown, value: boolean, path: Array<unknown> }): void
}

/**
 * Slot signatures for `<OrigamList>`. All slots below `default` are
 * forwarded straight through to the nested `<OrigamListChildren>` —
 * `divider` / `subheader` / `group` / `item` receive the destructured
 * `itemProps` object SPREAD as the scope (`v-bind="itemProps"`, not
 * `v-bind="{itemProps}"`), `childrenItem` mirrors ListChildren's own
 * `children` slot scope.
 */
export interface IListShowAllSlotProps {
    expanded: boolean
    toggle: () => void
    hiddenCount: number
    total: number
    controls: string
}

export interface IListSlots {
    'show-all'?: (data: IListShowAllSlotProps) => any
    default?: () => any
    childrenItem?: (data: { item: IInternalListItemChildren, index: number }) => any
    divider?: (props: IInternalListItem['props']) => any
    subheader?: (props: IInternalListItem['props']) => any
    group?: (props: IInternalListItem['props']) => any
    groupActivator?: (data: IListGroupActivatorSlotProps) => any
    item?: (props: IInternalListItem['props']) => any
}
