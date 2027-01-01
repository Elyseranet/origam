import type { ComputedRef, Ref } from 'vue'
import { computed } from 'vue'
import type { IDataTableGroupableItem } from '../../interfaces/DataTable/group.interface'
import type { IDataTableSortItem } from '../../interfaces/DataTable/sort.interface'
import { flattenItems, groupItems } from '../../utils/DataTable/group.util'

/*********************************************************
 * useGroupedItems
 *
 * @description
 * Pure item-grouping hook: builds the grouped tree (via `groupItems`)
 * and flattens it back to a display list honouring `opened` groups.
 * Independent from `useGroupBy` / `provideGroupBy` / `createGroupBy`
 * (own file) — it consumes `groupBy` / `opened` refs as plain
 * arguments, never the `ORIGAM_DATA_TABLE_GROUP_KEY` injection those
 * manage.
 *
 * @example
 * ```ts
 * import { computed, ref } from 'vue'
 * import { provideGroupBy, useGroupedItems } from 'origam/composables'
 * import type { IDataTableGroupableItem, IDataTableSortItem } from 'origam/interfaces'
 *
 * const groupBy = ref<Array<IDataTableSortItem>>([{ key: 'category' }])
 * const sortBy = ref<Array<IDataTableSortItem>>([])
 * const { opened } = provideGroupBy({ groupBy, sortBy })
 *
 * // With no groupBy the list is returned as is; otherwise it is grouped and
 * // flattened, keeping the rows of the groups listed in `opened`.
 * const sortedItems = computed(() => [] as Array<IDataTableGroupableItem>)
 * const { flatItems } = useGroupedItems(sortedItems, groupBy, opened)
 * ```
 *
 * @param items Items to group.
 * @param groupBy Grouping keys.
 * @param opened Ids of the expanded groups.
 ********************************************************/
export function useGroupedItems<T extends IDataTableGroupableItem> (
    items: ComputedRef<Array<T>>,
    groupBy: Ref<ReadonlyArray<IDataTableSortItem>>,
    opened: Ref<Set<string>>
) {
    const flatItems = computed(() => {
        if (!groupBy.value.length) return items.value

        const groupedItems = groupItems(items.value, groupBy.value.map(item => item.key))

        return flattenItems(groupedItems, opened.value)
    })

    return {flatItems}
}
