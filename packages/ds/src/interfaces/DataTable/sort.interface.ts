import type { IInternalDataTableHeader } from './data-table-header.interface'
import type { IInternalItem } from '../List/list-children.interface'

import type { TDataTableCompareFunction } from '../../types/DataTable/data-table.type'
import type { TSortDirection } from '../../types/Commons/sort.type'

import type { Ref } from 'vue'

export interface IDataTableSortProps {
    sortBy?: Array<IDataTableSortItem>
    customKeySort?: TDataTableCompareFunction
    multiSort?: boolean
    mustSort?: boolean
}

export interface IDataTableSortItem {
    key: string,
    order?: boolean | TSortDirection
}

export interface IDataTableProvideSort {
    sortBy: Ref<ReadonlyArray<IDataTableSortItem>>
    toggleSort: (column: IInternalDataTableHeader) => void
    isSorted: (column: IInternalDataTableHeader) => boolean
}

/*********************************************************
 * IDataTableSortItemsOptions
 *
 * @description
 * Options that control how table items are compared when sorting.
 ********************************************************/
export interface IDataTableSortItemsOptions<T extends IInternalItem = IInternalItem> {
    /*****************************************************
     * transform
     *
     * @description
     * Maps each item to the object whose keys are compared.
     ****************************************************/
    transform?: (item: T) => Record<string, any>
    /*****************************************************
     * sortFunctions
     *
     * @description
     * Custom compare functions per column key, applied to the compared values.
     ****************************************************/
    sortFunctions?: Record<string, TDataTableCompareFunction>
    /*****************************************************
     * sortRawFunctions
     *
     * @description
     * Custom compare functions per column key, applied to the raw items before
     * `sortFunctions`.
     ****************************************************/
    sortRawFunctions?: Record<string, TDataTableCompareFunction>
    /*****************************************************
     * locale
     *
     * @description
     * Locale used to compare strings.
     ****************************************************/
    locale?: string
}
