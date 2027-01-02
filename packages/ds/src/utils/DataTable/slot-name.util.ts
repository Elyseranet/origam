import { DATA_TABLE_HEADER_SLOT_PREFIX, DATA_TABLE_ITEM_SLOT_PREFIX, DATA_TABLE_RESERVED_HEADER_SLOT_NAMES } from '../../consts/DataTable/data-table.const'
import { DATA_TABLE_ROWS_SLOT_NAMES } from '../../consts/DataTable/data-table-rows.const'

import type { TDataTableRowsSlotName } from '../../types/DataTable/data-table-rows.type'
import type { TDataTableHeaderColumnSlotName, TDataTableItemColumnSlotName } from '../../types/DataTable/data-table-row.type'

/*********************************************************
 * isDataTableItemColumnSlot
 *
 * @description
 * Whether a slot name is a per-column cell slot (`item.*`).
 *
 * @remarks
 * `<OrigamDataTable>` mounts the headers and rows components, which
 * mount their cells and rows in turn: each link must forward the
 * slots that are not its own, or the consumer content never reaches
 * the element that renders it. These predicates are the only place
 * that split is described.
 *
 * They are type guards on purpose: a dynamic slot name typed
 * `string` cannot index the target slots interface (`vue-tsc`
 * TS7053).
 *
 * @param name Slot name.
 * @returns `true` for a column cell slot.
 ********************************************************/

export function isDataTableItemColumnSlot (name: string): name is TDataTableItemColumnSlotName {
    return name.startsWith(DATA_TABLE_ITEM_SLOT_PREFIX)
}

/*********************************************************
 * isDataTableHeaderColumnSlot
 *
 * @description
 * Whether a slot name is a per-column header slot (`header.*`),
 * excluding `header.mobile` and `header.loader`.
 *
 * @remarks
 * `header.mobile` and `header.loader` address slots of
 * `<OrigamDataTableHeaders>` itself, forwarded by name; no column
 * can have those keys.
 *
 * @param name Slot name.
 * @returns `true` for a column header slot.
 ********************************************************/
export function isDataTableHeaderColumnSlot (name: string): name is TDataTableHeaderColumnSlotName {
    return name.startsWith(DATA_TABLE_HEADER_SLOT_PREFIX)
        && !(DATA_TABLE_RESERVED_HEADER_SLOT_NAMES as ReadonlyArray<string>).includes(name)
}

/*********************************************************
 * pickDataTableRowsSlotNames
 *
 * @description
 * Keeps the slot names that the table rows component renders.
 *
 * @param names Slot names.
 * @returns The names to forward to the rows.
 ********************************************************/
export function pickDataTableRowsSlotNames (names: Array<string>): Array<TDataTableRowsSlotName> {
    return names.filter((name): name is TDataTableRowsSlotName => {
        return (DATA_TABLE_ROWS_SLOT_NAMES as ReadonlyArray<string>).includes(name)
            || isDataTableItemColumnSlot(name)
            || isDataTableHeaderColumnSlot(name)
    })
}

/*********************************************************
 * pickDataTableHeaderColumnSlotNames
 *
 * @description
 * Keeps only the per-column header slot names.
 *
 * @param names Slot names.
 * @returns The header slot names.
 ********************************************************/
export function pickDataTableHeaderColumnSlotNames (names: Array<string>): Array<TDataTableHeaderColumnSlotName> {
    return names.filter(isDataTableHeaderColumnSlot)
}

/*********************************************************
 * pickDataTableItemColumnSlotNames
 *
 * @description
 * Keeps only the per-column cell slot names.
 *
 * @param names Slot names.
 * @returns The cell slot names.
 ********************************************************/
export function pickDataTableItemColumnSlotNames (names: Array<string>): Array<TDataTableItemColumnSlotName> {
    return names.filter(isDataTableItemColumnSlot)
}
