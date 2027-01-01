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
 ********************************************************/
export type TDataTableRowSlotName = TDataTableItemColumnSlotName | TDataTableHeaderColumnSlotName
