import type { Ref } from 'vue'
import { inject, provide, toRef } from 'vue'
import { useVModel } from '../Commons/vModel.composable'
import { ORIGAM_DATA_TABLE_SORT_KEY } from '../../consts/DataTable/data-table.const'
import { SORT_DIRECTION } from '../../enums/Commons/sort.enum'
import type { IInternalDataTableHeader } from '../../interfaces/DataTable/data-table-header.interface'
import type { IDataTableProvideSort, IDataTableSortItem, IDataTableSortProps } from '../../interfaces/DataTable/sort.interface'

/*********************************************************
 * createSort
 *
 * @description
 * Reads the `sortBy` / `mustSort` / `multiSort` props into the v-model
 * + refs shape `provideSort` expects. Kept alongside `useSort` /
 * `provideSort` in this file — all three address the same
 * `ORIGAM_DATA_TABLE_SORT_KEY` contract. `useSortedItems` (own file)
 * is the pure item-sorting sibling and does not depend on any of the
 * three.
 *
 * @example
 * ```ts
 * import { createSort } from 'origam/composables'
 *
 * // `props` stands for the props of the component being set up (IDataTableProps).
 *
 * // Two-way binding on props.sortBy, plus refs on props.mustSort / props.multiSort.
 * const { sortBy, mustSort, multiSort } = createSort(props)
 * ```
 ********************************************************/
export function createSort (props: IDataTableSortProps) {
    const sortBy = useVModel(props, 'sortBy', []) as Ref<ReadonlyArray<IDataTableSortItem>>
    const mustSort = toRef(props, 'mustSort', false)
    const multiSort = toRef(props, 'multiSort', false)

    return {sortBy, mustSort, multiSort}
}

/*********************************************************
 * provideSort
 *
 * @description
 * Provider-side hook: wires `toggleSort` / `isSorted` on top of the
 * `sortBy` / `mustSort` / `multiSort` refs (typically built by
 * `createSort`) and provides `ORIGAM_DATA_TABLE_SORT_KEY` for `useSort`
 * consumers down the tree.
 *
 * @example
 * ```ts
 * import { ref } from 'vue'
 * import { createPagination, provideSort } from 'origam/composables'
 * import type { IDataTableSortItem } from 'origam/interfaces'
 *
 * // `props` stands for the props of the component being set up (IDataTableProps).
 *
 * const sortBy = ref<Array<IDataTableSortItem>>([])
 * const mustSort = ref(false)
 * const multiSort = ref(true)
 * const { page } = createPagination(props)
 *
 * // Passing `page` makes every sort change go back to page 1.
 * const { toggleSort, isSorted } = provideSort({ sortBy, mustSort, multiSort, page })
 * ```
 ********************************************************/
export function provideSort (options: {
    sortBy: Ref<ReadonlyArray<IDataTableSortItem>>
    mustSort: Ref<boolean>
    multiSort: Ref<boolean>
    page?: Ref<number>
}): IDataTableProvideSort {
    const {sortBy, mustSort, multiSort, page} = options

    const toggleSort = (column: IInternalDataTableHeader): void => {
        if (column.key == null) return

        let newSortBy = sortBy.value.map(x => ({...x})) ?? []
        const item = newSortBy.find(x => x.key === column.key)

        if (!item) {
            if (multiSort.value) newSortBy = [...newSortBy, {key: column.key, order: SORT_DIRECTION.ASC}]
            else newSortBy = [{key: column.key, order: SORT_DIRECTION.ASC}]
        } else if (item.order === SORT_DIRECTION.DESC) {
            if (mustSort.value) {
                item.order = SORT_DIRECTION.ASC
            } else {
                newSortBy = newSortBy.filter(x => x.key !== column.key)
            }
        } else {
            item.order = SORT_DIRECTION.DESC
        }

        sortBy.value = newSortBy
        if (page) page.value = 1
    }

    const isSorted = (column: IInternalDataTableHeader): boolean => {
        return !!sortBy.value.find((item) => item.key === column.key)
    }

    const data: IDataTableProvideSort = {sortBy, toggleSort, isSorted}

    provide(ORIGAM_DATA_TABLE_SORT_KEY, data)

    return data
}

/*********************************************************
 * useSort
 *
 * @description
 * Reads the injected sort state provided by `provideSort`.
 * Independent from `useSortedItems` (own file) — that hook sorts a
 * plain items array and never touches this injection.
 *
 * @example
 * ```ts
 * import { useSort } from 'origam/composables'
 * import type { IInternalDataTableHeader } from 'origam/interfaces'
 *
 * // In a descendant of the table root. Throws 'Missing sort!' when no ancestor
 * // called provideSort().
 * const { sortBy, toggleSort, isSorted } = useSort()
 *
 * const onHeaderClick = (column: IInternalDataTableHeader) => toggleSort(column)
 * ```
 ********************************************************/
export function useSort () {
    const data = inject(ORIGAM_DATA_TABLE_SORT_KEY)

    if (!data) throw new Error('Missing sort!')

    return data
}
