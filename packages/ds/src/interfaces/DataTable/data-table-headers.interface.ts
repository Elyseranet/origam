import type { TDataTableHeadersLoaderProps } from '../../types/DataTable/data-table-headers.type'
import type { ComputedRef, Ref, UnwrapRef } from 'vue'
import type { IColorProps } from '../Commons/color.interface'
import type { ICommonsComponentProps } from '../Commons/commons.interface'
import type { IDataTableHeaderCellColumnSlot } from './items.interface'
import type { IDataTableSortItem } from './sort.interface'
import type { IDisplayProps } from '../Commons/display.interface'
import type { IHeaderCellProps } from './header-cell-base.interface'
import type { IInternalDataTableHeader } from './data-table-header.interface'

import type { TIcon } from '../../types/Icon/icon.type'

/*********************************************************
 * IDataTableHeadersProps
 *
 * @description
 * Props for `<OrigamDataTableHeaders>` — the only consumer. Split out
 * of `interfaces/DataTable/headers.interface.ts` under issue #364,
 * which used to hold four distinct component surfaces
 * (Headers / HeadersCell / HeaderCell / HeadersCellMobile) in one
 * file.
 ********************************************************/
export interface IDataTableHeadersProps extends ICommonsComponentProps, IColorProps, IDisplayProps, TDataTableHeadersLoaderProps, IHeaderCellProps {

}

export interface IDataTableHeadersSlotProps {
    headers: Array<Array<IInternalDataTableHeader>>
    columns: Array<IInternalDataTableHeader>
    sortBy: UnwrapRef<Ref<ReadonlyArray<IDataTableSortItem>>>
    someSelected: UnwrapRef<ComputedRef<boolean>>
    allSelected: UnwrapRef<ComputedRef<boolean>>
    toggleSort: (column: IInternalDataTableHeader) => void
    selectAll: (value: boolean) => void
    getSortIcon: (column: IInternalDataTableHeader) => TIcon | undefined
    isSorted: (column: IInternalDataTableHeader) => boolean
}

/*********************************************************
 * IDataTableHeadersSlots
 *
 * @description
 * Slots of `<OrigamDataTableHeaders>`. `header.{key}` customises one
 * column's header cell.
 *
 * @remarks
 * `header.{key}` is rendered nowhere in this component: it is relayed to
 * `OrigamDataTableHeadersCell`, then to `OrigamDataTableHeaderCell`, which
 * owns the `<slot>`. `loader` has no scope.
 ********************************************************/
export interface IDataTableHeadersSlots {
    /*****************************************************
     * mobile
     *
     * @description
     * Replaces `default` when the headers switch to the mobile layout.
     ****************************************************/
    mobile?: (props: IDataTableHeadersSlotProps) => any
    /*****************************************************
     * default
     *
     * @description
     * Replaces the header rows; receives the columns and the sort and selection
     * helpers.
     ****************************************************/
    default?: (props: IDataTableHeadersSlotProps) => any
    /*****************************************************
     * loader
     *
     * @description
     * Replaces the loading indicator row of the header.
     ****************************************************/
    loader?: () => any
    [key: `header.${string}`]: ((props: IDataTableHeaderCellColumnSlot) => any) | undefined
}

/*********************************************************
 * IDataTableHeadersEmits
 *
 * @description
 * `<OrigamDataTableHeaders>` toggles sort/select through `useSort` /
 * `useSelection` (shared provide/inject state) — nothing is emitted
 * upward.
 ********************************************************/
export interface IDataTableHeadersEmits {}
