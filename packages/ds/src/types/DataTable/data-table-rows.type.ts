import OrigamDataTableRows from '../../components/DataTable/OrigamDataTableRows.vue'

/*********************************************************
 * TOrigamDataTableRows
 *
 * @description
 * Instance type of `<OrigamDataTableRows>`, for typing a template ref.
 ********************************************************/
export type TOrigamDataTableRows = InstanceType<typeof OrigamDataTableRows>

/*********************************************************
 * TDataTableHeaderColumnSlotName
 *
 * @description
 * Name of the header slot of a column: `header.{key}`.
 *
 * @remarks
 * A dynamic slot name must stay a template literal type, never `string`, so
 * TypeScript can index the target slots interface (otherwise TS7053 on each
 * relay). These types are the output of `utils/DataTable/slot-name.util.ts`.
 ********************************************************/
export type TDataTableHeaderColumnSlotName = `header.${string}`

/*********************************************************
 * TDataTableItemColumnSlotName
 *
 * @description
 * Name of the cell slot of a column: `item.{key}`.
 ********************************************************/
export type TDataTableItemColumnSlotName = `item.${string}`

/*********************************************************
 * TDataTableRowSlotName
 *
 * @description
 * Name of a column slot of the data table rows: `item.{key}` or
 * `header.{key}`.
 * @value `header.${string}` :: Slot of one column header, named by its key.
 * @value `item.${string}` :: Slot of one column cell, named by its key.
 ********************************************************/
export type TDataTableRowSlotName = TDataTableItemColumnSlotName | TDataTableHeaderColumnSlotName
