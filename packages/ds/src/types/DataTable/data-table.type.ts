import OrigamDataTable from '../../components/DataTable/OrigamDataTable.vue'
import OrigamDataTableGroupHeaderRow from '../../components/DataTable/OrigamDataTableGroupHeaderRow.vue'
import OrigamDataTableHeadersCellMobile from '../../components/DataTable/OrigamDataTableHeadersCellMobile.vue'

import { DATATABLE_SELECT_STRATEGY } from '../../enums/DataTable/data-table.enum'

import type { IDataTableItemKey } from '../../interfaces/DataTable/items.interface'

/*********************************************************
 * TDataTableCompareFunction
 *
 * @description
 * Compares two values to sort them.
 ********************************************************/
export type TDataTableCompareFunction<T = any> = (a: T, b: T) => number | null

/*********************************************************
 * TDataTableSortEntry
 *
 * @description
 * Item paired with the values used to sort it.
 ********************************************************/
export type TDataTableSortEntry<T> = readonly [T, Record<string, any>]

/*********************************************************
 * TDataTableCell
 *
 * @description
 * Attributes of a cell: an object, or a function of the row and column
 * returning one.
 * @value (data: Pick<IDataTableItemKey<T>, "value" | "column" | "index" | "item" | "internalItem">) => Record<string, any> :: Function returning the attributes of each cell.
 ********************************************************/
export type TDataTableCell<T> =
    /*********************************************************
     * Record<string, any>
     *
     * @description
     * Attributes applied to each cell.
     ********************************************************/
    | Record<string, any>
    | ((data: Pick<IDataTableItemKey<T>, 'index' | 'item' | 'internalItem' | 'value' | 'column'>) => Record<string, any>)

/*********************************************************
 * TDataTableSelectStrategy
 *
 * @description
 * Scope of row selection: a single row, the current page (default) or all
 * rows.
 ********************************************************/
export type TDataTableSelectStrategy = `${DATATABLE_SELECT_STRATEGY}`

/*********************************************************
 * TOrigamDataTable
 *
 * @description
 * Instance type of `<OrigamDataTable>`, for typing a template ref.
 ********************************************************/
export type TOrigamDataTable = InstanceType<typeof OrigamDataTable>

/*********************************************************
 * TOrigamDataTableGroupHeaderRow
 *
 * @description
 * Instance type of `<OrigamDataTableGroupHeaderRow>`, for typing a template
 * ref.
 ********************************************************/
export type TOrigamDataTableGroupHeaderRow = InstanceType<typeof OrigamDataTableGroupHeaderRow>
/*********************************************************
 * TOrigamDataTableHeadersCellMobile
 *
 * @description
 * Instance type of `<OrigamDataTableHeadersCellMobile>`, for typing a template
 * ref.
 ********************************************************/
export type TOrigamDataTableHeadersCellMobile = InstanceType<typeof OrigamDataTableHeadersCellMobile>
