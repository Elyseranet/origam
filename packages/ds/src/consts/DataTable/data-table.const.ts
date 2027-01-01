import type { InjectionKey, Ref } from 'vue'
import type { IInternalDataTableHeader } from '../../interfaces/DataTable/data-table-header.interface'
import type { IDataTableGroup } from '../../interfaces/DataTable/group.interface'
import type { IDataTableItem } from '../../interfaces/DataTable/items.interface'
import type { IDataTableSelectStrategy } from '../../interfaces/DataTable/select.interface'
import type { IDataTableSortItem } from '../../interfaces/DataTable/sort.interface'
import { provideSelection } from '../../composables/DataTable/select.composable'

export const ORIGAM_DATA_TABLE_EXPAND_KEY: InjectionKey<{
    expand: (item: IDataTableItem, value: boolean) => void
    expanded: Ref<Set<string>>
    expandOnClick: Ref<boolean | undefined>
    isExpanded: (item: IDataTableItem) => boolean
    toggleExpand: (item: IDataTableItem) => void
}> = Symbol.for('origam:data-table-expand')

export const ORIGAM_DATA_TABLE_GROUP_KEY: InjectionKey<{
    opened: Ref<Set<string>>
    toggleGroup: (group: IDataTableGroup) => void
    isGroupOpen: (group: IDataTableGroup) => boolean
    sortByWithGroups: Ref<Array<IDataTableSortItem>>
    groupBy: Ref<ReadonlyArray<IDataTableSortItem>>
    extractRows: (items: Array<IDataTableItem | IDataTableGroup<IDataTableItem>>) => Array<IDataTableItem>
}> = Symbol.for('origam:data-table-group')

export const ORIGAM_DATA_TABLE_HEADERS_KEY: InjectionKey<{
    headers: Ref<Array<Array<IInternalDataTableHeader>>>
    columns: Ref<Array<IInternalDataTableHeader>>
}> = Symbol.for('origam:data-table-headers')

export const DEFAULT_HEADER = {title: '', sortable: false}
export const DEFAULT_ACTION_HEADER = {...DEFAULT_HEADER, width: 48}

export const ORIGAM_DATA_TABLE_PAGINATION_KEY: InjectionKey<{
    page: Ref<number>
    itemsPerPage: Ref<number>
    startIndex: Ref<number>
    stopIndex: Ref<number>
    pageCount: Ref<number>
    itemsLength: Ref<number>
    prevPage: () => void
    nextPage: () => void
    setPage: (value: number) => void
    setItemsPerPage: (value: number) => void
}> = Symbol.for('origam:data-table-pagination')

/*********************************************************
 * DATA_TABLE_DEFAULT_PAGE
 *
 * @description
 * Pagination in this DS is ONE-based: the first page is `1`, never `0`.
 * The value doubles as the fallback `createPagination` coerces an
 * undefined `page` prop to, as the lower clamp bound of `nextPage` /
 * `prevPage` / `setPage`, and as the page `setItemsPerPage` resets to.
 ********************************************************/
export const DATA_TABLE_DEFAULT_PAGE = 1

/*********************************************************
 * DATA_TABLE_DEFAULT_ITEMS_PER_PAGE
 *
 * @description
 * Rows rendered per page when the consumer passes no `itemsPerPage`.
 ********************************************************/
export const DATA_TABLE_DEFAULT_ITEMS_PER_PAGE = 10

/*********************************************************
 * DATA_TABLE_ITEMS_PER_PAGE_ALL
 *
 * @description
 * Sentinel `itemsPerPage` value meaning "no pagination — show every
 * row". It is NOT a count: `startIndex` collapses to `0`, `stopIndex`
 * to `itemsLength`, and `pageCount` to `DATA_TABLE_MIN_PAGE_COUNT`.
 * `-1` rather than `0` because `0` is a legitimate "empty page" value
 * a consumer could reach by binding a numeric input.
 ********************************************************/
export const DATA_TABLE_ITEMS_PER_PAGE_ALL = -1

/*********************************************************
 * DATA_TABLE_MIN_PAGE_COUNT
 *
 * @description
 * Floor of `pageCount`. An empty table still has one (empty) page —
 * returning `0` would make the one-based `page` ref unclampable and
 * `watchEffect` would drive it to `0`, a page that cannot exist.
 ********************************************************/
export const DATA_TABLE_MIN_PAGE_COUNT = 1

/*********************************************************
 * DATA_TABLE_PAGINATION_MISSING_ERROR
 *
 * @description
 * Thrown by `usePagination` when no ancestor called
 * `providePagination`.
 ********************************************************/
export const DATA_TABLE_PAGINATION_MISSING_ERROR = 'Missing pagination!'

/*********************************************************
 * DATA_TABLE_ROWS_SLOT_NAMES
 *
 * @description
 * Slot names `<OrigamDataTable>` relays verbatim down to
 * `<OrigamDataTableRows>`, which owns the loading / empty / per-row
 * rendering. `data-table-group` and `data-table-select` travel one hop
 * further, to `<OrigamDataTableGroupHeaderRow>`.
 *
 * @description
 * They are listed rather than inferred because the relay is an
 * INTERSECTION: only a name a descendant actually renders is worth
 * forwarding, and a `v-for` over `$slots` would also push `top` /
 * `bottom` / `thead` — names `<OrigamDataTableRows>` does not declare —
 * into its `$slots`.
 ********************************************************/
export const DATA_TABLE_ROWS_SLOT_NAMES = [
    /*********************************************************
     * 'loading'
     *
     * @description
     * The loading slot, forwarded by the data table to its rows.
     ********************************************************/
    'loading',
    /*********************************************************
     * 'no-data'
     *
     * @description
     * The no-data slot, forwarded by the data table to its rows.
     ********************************************************/
    'no-data',
    /*********************************************************
     * 'item'
     *
     * @description
     * The item slot, forwarded by the data table to its rows.
     ********************************************************/
    'item',
    /*********************************************************
     * 'group-header'
     *
     * @description
     * The group-header slot, forwarded by the data table to its rows.
     ********************************************************/
    'group-header',
    /*********************************************************
     * 'expanded-row'
     *
     * @description
     * The expanded-row slot, forwarded by the data table to its rows.
     ********************************************************/
    'expanded-row',
    /*********************************************************
     * 'data-table-group'
     *
     * @description
     * The data-table-group slot, forwarded by the data table to its rows.
     ********************************************************/
    'data-table-group',
    /*********************************************************
     * 'data-table-select'
     *
     * @description
     * The data-table-select slot, forwarded by the data table to its rows.
     ********************************************************/
    'data-table-select'
] as const

/*********************************************************
 * DATA_TABLE_ITEM_SLOT_PREFIX
 *
 * @description
 * Prefix of the per-column cell slots, such as `item.name`.
 *
 * @remarks
 * Column slot names are only known at runtime, one per column, so
 * every relay matches on the prefix instead of an enumerated list.
 ********************************************************/
export const DATA_TABLE_ITEM_SLOT_PREFIX = 'item.'
/*********************************************************
 * DATA_TABLE_HEADER_SLOT_PREFIX
 *
 * @description
 * Prefix of the per-column header slots, such as `header.name`.
 ********************************************************/
export const DATA_TABLE_HEADER_SLOT_PREFIX = 'header.'

/*********************************************************
 * DATA_TABLE_RESERVED_HEADER_SLOT_NAMES
 *
 * @description
 * The two `header.` names that are NOT column-driven. They address
 * `<OrigamDataTableHeaders>`'s own `mobile` / `loader` slots and are
 * already forwarded explicitly by `<OrigamDataTable>`; matching them on
 * the prefix would send them a second time, to a column that cannot
 * exist.
 ********************************************************/
export const DATA_TABLE_RESERVED_HEADER_SLOT_NAMES = [
    /*********************************************************
     * 'header.mobile'
     *
     * @description
     * The header.mobile slot addresses the table headers, not a column named mobile.
     ********************************************************/
    'header.mobile',
    /*********************************************************
     * 'header.loader'
     *
     * @description
     * The header.loader slot addresses the table headers, not a column named loader.
     ********************************************************/
    'header.loader'
] as const

export const ORIGAM_DATA_TABLE_SELECT_KEY: InjectionKey<ReturnType<typeof provideSelection>> = Symbol.for('origam:data-table-selection')

export const ORIGAM_DATA_TABLE_SHOW_SELECT_KEY: InjectionKey<Ref<boolean>> = Symbol.for('origam:data-table-show-select')

export const singleSelectStrategy: IDataTableSelectStrategy = {
    showSelectAll: false,
    allSelected: () => [],
    select: ({items, value}) => {
        return new Set(value && items.length > 0 ? [items[0].value] : [])
    },
    selectAll: ({selected}) => selected
}

export const pageSelectStrategy: IDataTableSelectStrategy = {
    showSelectAll: true,
    allSelected: ({currentPage}) => currentPage,
    select: ({items, value, selected}) => {
        for (const item of items) {
            if (value) selected.add(item.value)
            else selected.delete(item.value)
        }

        return selected
    },
    selectAll: ({value, currentPage, selected}) => pageSelectStrategy.select({items: currentPage, value, selected})
}

export const allSelectStrategy: IDataTableSelectStrategy = {
    showSelectAll: true,
    allSelected: ({allItems}) => allItems,
    select: ({items, value, selected}) => {
        for (const item of items) {
            if (value) selected.add(item.value)
            else selected.delete(item.value)
        }

        return selected
    },
    selectAll: ({value, allItems, selected}) => allSelectStrategy.select({items: allItems, value, selected})
}

export const ORIGAM_DATA_TABLE_SORT_KEY: InjectionKey<{
    sortBy: Ref<ReadonlyArray<IDataTableSortItem>>
    toggleSort: (column: IInternalDataTableHeader) => void
    isSorted: (column: IInternalDataTableHeader) => boolean
}> = Symbol.for('origam:data-table-sort')

/*********************************************************
 * Default data table icons
 *
 * @description
 * SVG paths from @mdi/js 7.4.47 (Apache-2.0), see ATTRIBUTION.md. Embedded so the
 * icons show without the MDI font (#2098).
 ********************************************************/
export const DATA_TABLE_ARROW_DOWN_ICON = 'M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z'
export const DATA_TABLE_ARROW_UP_ICON = 'M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z'
export const DATA_TABLE_CHECKBOX_BLANK_OUTLINE_ICON = 'M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M19,5V19H5V5H19Z'
export const DATA_TABLE_CHECKBOX_MARKED_OUTLINE_ICON = 'M19,19H5V5H15V3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V11H19M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z'
export const DATA_TABLE_CHEVRON_DOWN_ICON = 'M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z'
export const DATA_TABLE_CHEVRON_RIGHT_ICON = 'M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z'
export const DATA_TABLE_CHEVRON_UP_ICON = 'M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z'
export const DATA_TABLE_MINUS_BOX_ICON = 'M17,13H7V11H17M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z'
