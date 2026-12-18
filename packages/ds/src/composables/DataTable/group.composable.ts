import type { Ref } from 'vue'
import { computed, inject, provide, ref } from 'vue'
import { useVModel } from '../Commons/vModel.composable'
import { ORIGAM_DATA_TABLE_GROUP_KEY } from '../../consts/DataTable/data-table.const'
import type { IDataTableGroup, IDataTableGroupableItem, IDataTableGroupProps, IDataTableProvideGroup } from '../../interfaces/DataTable/group.interface'
import type { IDataTableSortItem } from '../../interfaces/DataTable/sort.interface'

/*********************************************************
 * createGroupBy
 *
 * @description
 * Reads the `groupBy` prop into the v-model ref `provideGroupBy`
 * expects. Kept alongside `useGroupBy` / `provideGroupBy` in this file
 * — all three address the same `ORIGAM_DATA_TABLE_GROUP_KEY` contract.
 * `useGroupedItems` (own file) is the pure item-grouping sibling and
 * does not depend on any of the three.
 *
 * @example
 * ```ts
 * import { createGroupBy } from 'origam/composables'
 *
 * // `props` stands for the props of the component being set up (IDataTableProps).
 *
 * // Two-way binding on props.groupBy (controlled or uncontrolled).
 * const { groupBy } = createGroupBy(props)
 * groupBy.value = [{ key: 'category', order: 'asc' }]
 * ```
 ********************************************************/
export function createGroupBy (props: IDataTableGroupProps) {
    const groupBy = useVModel(props, 'groupBy', []) as Ref<ReadonlyArray<IDataTableSortItem>>

    return {groupBy}
}

/*********************************************************
 * provideGroupBy
 *
 * @description
 * Provider-side hook: derives `sortByWithGroups` plus the
 * `toggleGroup` / `isGroupOpen` / `extractRows` helpers, and provides
 * `ORIGAM_DATA_TABLE_GROUP_KEY` for `useGroupBy` consumers down the
 * tree.
 *
 * @example
 * ```ts
 * import { ref } from 'vue'
 * import { provideGroupBy } from 'origam/composables'
 * import type { IDataTableSortItem } from 'origam/interfaces'
 *
 * const groupBy = ref<Array<IDataTableSortItem>>([{ key: 'category' }])
 * const sortBy = ref<Array<IDataTableSortItem>>([])
 *
 * // Groups come first in the effective sort order (sortByWithGroups).
 * const { sortByWithGroups, opened, toggleGroup, extractRows } = provideGroupBy({ groupBy, sortBy })
 * ```
 ********************************************************/
export function provideGroupBy (options: {
    groupBy: Ref<ReadonlyArray<IDataTableSortItem>>,
    sortBy: Ref<ReadonlyArray<IDataTableSortItem>>
}): IDataTableProvideGroup {
    const {groupBy, sortBy} = options
    const opened = ref(new Set<string>())

    const sortByWithGroups = computed(() => {
        return groupBy.value.map<IDataTableSortItem>(val => ({
            ...val,
            order: val.order ?? false
        })).concat(sortBy.value)
    })

    const isGroupOpen = (group: IDataTableGroup) => {
        return opened.value.has(group.id)
    }
    const toggleGroup = (group: IDataTableGroup) => {
        const newOpened = new Set(opened.value)
        if (!isGroupOpen(group)) newOpened.add(group.id)
        else newOpened.delete(group.id)

        opened.value = newOpened
    }
    const extractRows = <T extends IDataTableGroupableItem> (items: (T | IDataTableGroup<T>)[]) => {
        const dive = (group: IDataTableGroup<T>): T[] => {
            const arr = []

            for (const item of group.items) {
                if ('type' in item && item.type === 'group') {
                    arr.push(...dive(item))
                } else {
                    arr.push(item)
                }
            }

            return arr
        }

        return dive({type: 'group', items, id: 'dummy', key: 'dummy', value: 'dummy', depth: 0})
    }

    const data = {sortByWithGroups, toggleGroup, opened, groupBy, extractRows, isGroupOpen}

    provide(ORIGAM_DATA_TABLE_GROUP_KEY, data)

    return data
}

/*********************************************************
 * useGroupBy
 *
 * @description
 * Reads the injected group state provided by `provideGroupBy`.
 * Independent from `useGroupedItems` (own file) — that hook groups a
 * plain items array and never touches this injection.
 *
 * @example
 * ```ts
 * import { useGroupBy } from 'origam/composables'
 * import type { IDataTableGroup } from 'origam/interfaces'
 *
 * // In a descendant of the table root. Throws 'Missing group!' when no
 * // ancestor called provideGroupBy().
 * const { isGroupOpen, toggleGroup } = useGroupBy()
 *
 * const onGroupHeaderClick = (group: IDataTableGroup) => {
 *     toggleGroup(group)
 *     return isGroupOpen(group)
 * }
 * ```
 ********************************************************/
export function useGroupBy () {
    const data = inject(ORIGAM_DATA_TABLE_GROUP_KEY)

    if (!data) throw new Error('Missing group!')

    return data
}
