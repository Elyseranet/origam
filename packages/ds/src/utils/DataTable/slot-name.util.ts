import {
    DATA_TABLE_HEADER_SLOT_PREFIX,
    DATA_TABLE_ITEM_SLOT_PREFIX,
    DATA_TABLE_RESERVED_HEADER_SLOT_NAMES,
    DATA_TABLE_ROWS_SLOT_NAMES
} from '../../consts/DataTable/data-table.const'

import type { TDataTableRowsSlotName } from '../../types/DataTable/data-table.type'
import type {
    TDataTableHeaderColumnSlotName,
    TDataTableItemColumnSlotName
} from '../../types/DataTable/data-table-rows.type'

/*********************************************************
 * isDataTableItemColumnSlot
 *
 * @description
 * Whether a slot name is a per-column cell slot (`item.*`).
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
