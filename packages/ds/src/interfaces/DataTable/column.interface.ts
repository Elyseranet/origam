import { ALIGN } from '../../enums/Commons/align.enum'
import type {
    ICommonsComponentProps,
    ITagProps
} from '../Commons/commons.interface'
import type { IDimensionProps } from '../Commons/dimension.interface'
import type { IPaddingProps } from '../Commons/padding.interface'

export interface IDataTableColumnProps extends ICommonsComponentProps, ITagProps, IDimensionProps, IPaddingProps {
    /*****************************************************
     * align
     *
     * @description
     * Horizontal alignment of the cell content: `start` (default), `end` or
     * `center`.
     ****************************************************/
    align?: ALIGN.START | ALIGN.END | ALIGN.CENTER
    /*****************************************************
     * fixed
     *
     * @description
     * Pins the cell so it stays visible during horizontal scrolling.
     ****************************************************/
    fixed?: boolean
    /*****************************************************
     * fixedOffset
     *
     * @description
     * Left offset of a pinned cell.
     ****************************************************/
    fixedOffset?: number | string
    /*****************************************************
     * lastFixed
     *
     * @description
     * Draws the separator border after the last pinned column.
     ****************************************************/
    lastFixed?: boolean
    /*****************************************************
     * nowrap
     *
     * @description
     * Keeps the cell content on one line and truncates it with an ellipsis.
     ****************************************************/
    nowrap?: boolean
}

/** Slot signature for `<OrigamDataTableColumnCell>` — a plain content cell,
 *  no scope passed through (the header/row callers compute their own
 *  scoped props before forwarding into this wrapper). */
export interface IDataTableColumnCellSlots {
    /*****************************************************
     * default
     *
     * @description
     * Content of the cell.
     ****************************************************/
    default?: () => any
}

/*********************************************************
 * IDataTableColumnCellEmits
 *
 * @description
 * `<OrigamDataTableColumnCell>` renders a static `<td>`/`<th>` cell —
 * no user interaction is wired, nothing is emitted.
 ********************************************************/
export interface IDataTableColumnCellEmits {}
