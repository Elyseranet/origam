import OrigamDataTableHeaderCell from '../../components/DataTable/OrigamDataTableHeaderCell.vue'
import type { IDataTableItemKey } from '../../interfaces/DataTable/items.interface'

/*********************************************************
 * TOrigamDataTableHeaderCell
 *
 * @description
 * Instance type of `<OrigamDataTableHeaderCell>`, for typing a template ref.
 ********************************************************/
export type TOrigamDataTableHeaderCell = InstanceType<typeof OrigamDataTableHeaderCell>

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
