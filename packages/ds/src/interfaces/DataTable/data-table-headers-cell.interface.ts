import type { IColorProps } from '../Commons/color.interface'
import type { ICommonsComponentProps } from '../Commons/commons.interface'
import type { IDataTableHeaderCellColumnSlot } from './items.interface'
import type { IHeaderCellProps } from './header-cell-base.interface'
import type { IInternalDataTableHeader } from './data-table-header.interface'

/*********************************************************
 * IDataTableHeadersCellProps
 *
 * @description
 * Props for `<OrigamDataTableHeadersCell>` — the only consumer. Split
 * out of `interfaces/DataTable/headers.interface.ts` under issue
 * #364, which used to hold four distinct component surfaces
 * (Headers / HeadersCell / HeaderCell / HeadersCellMobile) in one
 * file.
 ********************************************************/
export interface IDataTableHeadersCellProps extends ICommonsComponentProps, IColorProps, IHeaderCellProps {
    /*****************************************************
     * headers
     *
     * @description
     * Header rows to render, each one a list of column definitions.
     ****************************************************/
    headers: Array<Array<IInternalDataTableHeader>>
}

/*********************************************************
 * IDataTableHeadersCellSlots
 *
 * @description
 * Slots of `<OrigamDataTableHeadersCell>`: the per-column `header.{key}`
 * slots, forwarded to each header cell.
 ********************************************************/
export interface IDataTableHeadersCellSlots {
    [key: `header.${string}`]: ((props: IDataTableHeaderCellColumnSlot) => any) | undefined
}

/*********************************************************
 * IDataTableHeadersCellEmits
 *
 * @description
 * `<OrigamDataTableHeadersCell>` has no click/interaction handler of its
 * own — every column cell forwards to `<origam-data-table-header-cell>`.
 * Nothing is emitted upward.
 ********************************************************/
export interface IDataTableHeadersCellEmits {}
