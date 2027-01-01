import type { Ref } from 'vue'
import { computed } from 'vue'
import type { IDataTableSortItem } from '../../interfaces/DataTable/sort.interface'
import type { IInternalItem } from '../../interfaces/List/list-children.interface'
import type { TDataTableCompareFunction } from '../../types/DataTable/data-table.type'
import { sortItems } from '../../utils/DataTable/sort.util'

/*********************************************************
 * useSortedItems
 *
 * @description
 * Pure item-sorting hook: applies `sortBy` (+ optional custom compare
 * functions) to a plain items array. Independent from `useSort` /
 * `provideSort` / `createSort` (own file) — it consumes a `sortBy` ref
 * as a plain argument, never the `ORIGAM_DATA_TABLE_SORT_KEY`
 * injection those manage.
 *
 * @example
 * ```ts
 * import { computed, ref } from 'vue'
 * import { createHeaders, useDataTableItems, useSortedItems } from 'origam/composables'
 * import type { IDataTableSortItem } from 'origam/interfaces'
 *
 * // `props` stands for the props of the component being set up (IDataTableProps).
 *
 * const { columns, sortFunctions, sortRawFunctions } = createHeaders(props)
 * const sortBy = ref<Array<IDataTableSortItem>>([{ key: 'name', order: 'asc' }])
 * const { items } = useDataTableItems(props, columns)
 *
 * const { sortedItems } = useSortedItems({ customKeySort: props.customKeySort }, items, sortBy, {
 *     transform: item => item.columns,
 *     sortFunctions,
 *     sortRawFunctions,
 *     locale: computed(() => 'en')
 * })
 * ```
 *
 * @param props Props providing `customKeySort` compare functions.
 * @param items Items to sort.
 * @param sortBy Sort keys and their order.
 * @param options Optional value transform, extra compare functions
 * and sort locale.
 ********************************************************/
export function useSortedItems<T extends IInternalItem> (
    props: {
        customKeySort: TDataTableCompareFunction | undefined
    },
    items: Ref<T[]>,
    sortBy: Ref<ReadonlyArray<IDataTableSortItem>>,
    options?: {
        transform?: (item: T) => Record<string, unknown>
        sortFunctions?: Ref<Record<string, TDataTableCompareFunction> | undefined>
        sortRawFunctions?: Ref<Record<string, TDataTableCompareFunction> | undefined>
        locale?: Ref<string | undefined>
    }
) {
    const sortedItems = computed(() => {
        if (!sortBy.value.length) return items.value

        return sortItems(items.value, sortBy.value, {
            transform: options?.transform,
            sortFunctions: {
                ...props.customKeySort,
                ...options?.sortFunctions?.value
            },
            sortRawFunctions: options?.sortRawFunctions?.value,
            locale: options?.locale?.value
        })
    })

    return {sortedItems}
}
