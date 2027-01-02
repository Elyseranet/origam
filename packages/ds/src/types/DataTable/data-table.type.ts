import OrigamDataTable from '../../components/DataTable/OrigamDataTable.vue'
import OrigamDataTableGroupHeaderRow from '../../components/DataTable/OrigamDataTableGroupHeaderRow.vue'
import OrigamDataTableHeadersCellMobile from '../../components/DataTable/OrigamDataTableHeadersCellMobile.vue'

import { DATA_TABLE_ROWS_SLOT_NAMES } from '../../consts/DataTable/data-table.const'
import { DATATABLE_SELECT_STRATEGY } from '../../enums/DataTable/data-table.enum'

import type { IDataTableItemKey } from '../../interfaces/DataTable/items.interface'

import type { TDataTableRowSlotName } from './data-table-rows.type'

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
 * TDataTableHeaderCell
 *
 * @description
 * Attributes of a header cell: an object, or a function of the row returning
 * one.
 * @value (data: Pick<IDataTableItemKey<any>, "value" | "index" | "item" | "internalItem">) => Record<string, any> :: Function returning the attributes of each header cell.
 ********************************************************/
export type TDataTableHeaderCell =
    /*********************************************************
     * Record<string, any>
     *
     * @description
     * Attributes applied to each header cell.
     ********************************************************/
    | Record<string, any>
    | ((data: Pick<IDataTableItemKey<any>, 'index' | 'item' | 'internalItem' | 'value'>) => Record<string, any>)

/*********************************************************
 * TDataTableRow
 *
 * @description
 * Attributes of a row: an object, or a function of the row returning one.
 * @value (data: Pick<IDataTableItemKey<T>, "index" | "item" | "internalItem">) => Record<string, any> :: Function returning the attributes of each row.
 ********************************************************/
export type TDataTableRow<T> =
    /*********************************************************
     * Record<string, any>
     *
     * @description
     * Attributes applied to each row.
     ********************************************************/
    | Record<string, any>
    | ((data: Pick<IDataTableItemKey<T>, 'index' | 'item' | 'internalItem'>) => Record<string, any>)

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
 * TDataTableRowsSlotName
 *
 * @description
 * Every slot name `<OrigamDataTable>` forwards to its rows: the fixed names
 * plus the `header.{key}` and `item.{key}` slots of the columns.
 * @value loading :: Slot shown while rows are loading.
 * @value `header.${string}` :: Slot of one column header, named by its key.
 * @value `item.${string}` :: Slot of one column cell, named by its key.
 * @value item :: Slot that renders a whole row.
 * @value no-data :: Slot shown when there is no row.
 * @value group-header :: Slot of a group header row.
 * @value expanded-row :: Slot of the content of an expanded row.
 * @value data-table-group :: Slot of the group cell.
 * @value data-table-select :: Slot of the selection cell.
 ********************************************************/
export type TDataTableRowsSlotName = typeof DATA_TABLE_ROWS_SLOT_NAMES[number] | TDataTableRowSlotName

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
