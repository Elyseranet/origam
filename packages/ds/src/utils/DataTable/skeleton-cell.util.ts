import { ALIGN } from '../../enums/Commons/align.enum'
import { DATATABLE_SKELETON_CELL } from '../../enums/DataTable/data-table.enum'
import type { IInternalDataTableHeader } from '../../interfaces/DataTable/data-table-header.interface'

/*********************************************************
 * getSkeletonCellShape
 *
 * @description
 * Placeholder shape of a table cell: control for select and expand
 * columns, end-aligned value or text.
 *
 * @remarks
 * The column descriptor has no type, so the shape is read from its
 * reserved keys and its alignment.
 *
 * @param column Column key and alignment.
 * @returns The cell shape.
 ********************************************************/
export function getSkeletonCellShape (column: Pick<IInternalDataTableHeader, 'key' | 'align'>): DATATABLE_SKELETON_CELL {
    if (column.key === 'data-table-select' || column.key === 'data-table-expand') return DATATABLE_SKELETON_CELL.CONTROL

    if (column.align === ALIGN.END) return DATATABLE_SKELETON_CELL.END

    return DATATABLE_SKELETON_CELL.TEXT
}
