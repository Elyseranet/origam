import OrigamDataTableRows from '../../components/DataTable/OrigamDataTableRows.vue'
import { DATA_TABLE_ROWS_SLOT_NAMES } from '../../consts/DataTable/data-table-rows.const'
import type { TDataTableRowSlotName } from './data-table-row.type'

/*********************************************************
 * TOrigamDataTableRows
 *
 * @description
 * Instance type of `<OrigamDataTableRows>`, for typing a template ref.
 ********************************************************/
export type TOrigamDataTableRows = InstanceType<typeof OrigamDataTableRows>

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
