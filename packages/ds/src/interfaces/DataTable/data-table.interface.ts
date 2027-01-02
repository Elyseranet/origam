import type { UnwrapRef } from 'vue'
import type { ICommonsComponentEmits } from '../Commons/commons.interface'
import type {
    IDataTableExpandProps,
    IDataTableProvideExpanded
} from './expand.interface'
import type { IDataTableFooterProps } from './footer.interface'
import type {
    IDataTableGroup,
    IDataTableGroupableItem,
    IDataTableGroupHeaderRowGroupSlot,
    IDataTableGroupHeaderRowSelectSlot,
    IDataTableGroupHeaderSlot,
    IDataTableGroupProps,
    IDataTableProvideGroup
} from './group.interface'
import type {
    IDataTableHeaderProps,
    IInternalDataTableHeader
} from './data-table-header.interface'
import type {
    IDataTableHeadersProps,
    IDataTableHeadersSlotProps
} from './data-table-headers.interface'
import type {
    IDataTableItem,
    IDataTableItemBaseSlot,
    IDataTableItemKey,
    IDataTableItemSlot,
    IDataTableItemsProps
} from './items.interface'
import type {
    IDataTablePaginationProps,
    IDataTableProvidePagination
} from './pagination.interface'
import type {
    IDataTableProvideSelection,
    IDataTableSelectProps
} from './select.interface'
import type {
    IDataTableProvideSort,
    IDataTableSortItem,
    IDataTableSortProps
} from './sort.interface'
import type { IDataTableRowProps } from './data-table-row.interface'
import type { IFiltersProps } from '../Commons/filters.interface'
import type { ITableProps } from '../Table/table.interface'

export interface IDataTableProps extends ITableProps, Omit<IDataTableRowProps, 'item'>,IDataTableExpandProps, IDataTableGroupProps, IDataTableHeaderProps, IDataTableItemsProps, IDataTableSelectProps, IDataTableSortProps, IDataTableHeadersProps, IDataTablePaginationProps, IFiltersProps, IDataTableFooterProps {
    hideDefaultBody?: boolean
    hideDefaultFooter?: boolean
    hideDefaultHeader?: boolean
    search?: string
}

export interface IDataTableSlotProps<T> {
    page: number
    itemsPerPage: number
    /**
     * `readonly … | undefined`, not `UnwrapRef<IDataTableProvideSort['sortBy']>`:
     * this is the pre-`provide()` value straight out of `createSort()`'s
     * `useVModel(props, 'sortBy', [])`, which mirrors the OPTIONAL
     * `IDataTableSortProps.sortBy` prop type — not the always-defined,
     * mutable array `IDataTableProvideSort` exposes to descendants after
     * `provideSort()` runs.
     */
    sortBy: readonly IDataTableSortItem[] | undefined
    pageCount: number
    toggleSort: IDataTableProvideSort['toggleSort']
    setItemsPerPage: IDataTableProvidePagination['setItemsPerPage']
    someSelected: boolean
    allSelected: boolean
    isSelected: IDataTableProvideSelection['isSelected']
    select: IDataTableProvideSelection['select']
    selectAll: IDataTableProvideSelection['selectAll']
    toggleSelect: IDataTableProvideSelection['toggleSelect']
    isExpanded: IDataTableProvideExpanded['isExpanded']
    toggleExpand: IDataTableProvideExpanded['toggleExpand']
    isGroupOpen: IDataTableProvideGroup['isGroupOpen']
    toggleGroup: IDataTableProvideGroup['toggleGroup']
    items: T[]
    /**
     * `IDataTableGroupableItem<T>`, not `IDataTableItem<T>`: this is
     * `extractRows()`'s return type (flattened groups, no `key` / `index` /
     * `columns` guaranteed by the type system — those DO exist on the real
     * objects at runtime, but only because `OrigamDataTable`'s call site
     * narrows the generic through an `as unknown as` cast upstream of
     * `extractRows`, which this field can't see through).
     */
    internalItems: Array<IDataTableGroupableItem<T>>
    /** `readonly`: straight from `usePaginatedItems()`'s `Ref<readonly (T | IDataTableGroup<T>)[]>`. */
    groupedItems: ReadonlyArray<IDataTableItem<T> | IDataTableGroup<IDataTableItem<T>>>
    columns: Array<IInternalDataTableHeader>
    headers: Array<Array<IInternalDataTableHeader>>
}

/*********************************************************
 * IDataTableEmits
 *
 * @description
 * Emits de `<OrigamDataTable>` — pagination, tri, expansion, selection, et
 * le v-model qui les relie.
 *
 * @description
 * `expand` et `select` signalent l'activation de la bascule de depliage et
 * de la case a cocher d'une ligne, relayees depuis `<OrigamDataTableRow>` a
 * travers `<OrigamDataTableRows>` ; leur charge nomme la ligne et l'etat
 * atteint. ⛔ Leur relation aux `update:` correspondants est constante :
 * `update:expanded` et `update:modelValue` portent l'ENSEMBLE resultant,
 * ces deux-la portent la ligne qui l'a provoque.
 *
 * @description
 * ⛔ `update:groupBy` n'est deliberement PAS declare ici. `groupBy` est une
 * prop en lecture seule vue de l'interieur : `toggleGroup()` (expose par
 * `provideGroupBy`) ne fait qu'ouvrir ou fermer une section deja groupee —
 * il n'ecrit jamais `groupBy.value`, et rien d'autre dans l'arbre ne le fait
 * (`grep -rn "groupBy\.value\s*=" packages/ds/src/` ne rend aucune ligne).
 * Declarer un emit que Vue n'emet jamais ne fait que retirer l'ecouteur
 * `@update:group-by` d'un consommateur de `$attrs`, pour rien — voir le
 * garde `unemitted-declarations`. Retire par l'audit qui a corrige
 * #373/#376/#416/#430/#446.
 ********************************************************/
export interface IDataTableEmits extends ICommonsComponentEmits {
    /** Fired when the current page changes. */
    (e: 'update:page', value: number): void
    /** Fired when the items-per-page setting changes. */
    (e: 'update:itemsPerPage', value: number): void
    /** Fired when the sort configuration changes. Use for server-side sorting. */
    (e: 'update:sortBy', value: UnwrapRef<IDataTableProvideSort['sortBy']>): void
    /** Fired after any pagination, sort or group-by change. Bundles all current options in one payload. */
    (e: 'update:options', value: Record<string, unknown>): void
    /** The set of expanded rows changed. */
    (e: 'update:expanded', value: ReadonlySet<unknown>): void
    /** Fired after filtering/pagination. Use to count total server-side items. */
    (e: 'update:currentItems', value: Array<IDataTableItem>): void
    /** A row was expanded or collapsed. */
    (e: 'expand', payload?: { item: IDataTableItem, value: boolean }): void
    /** A row was selected or unselected. */
    (e: 'select', payload?: { item: IDataTableItem, value: boolean }): void
}

/*********************************************************
 * IDataTableSlots
 *
 * @description
 * Slots of `<OrigamDataTable>`, including the per-column `item.{key}` (cell)
 * and `header.{key}` (header) families.
 *
 * @remarks
 * `item.data-table-select` and `item.data-table-expand` address the system
 * columns. `header.{key}` reaches both the `<th>` and the cell title of the
 * mobile layout; `header.mobile` and `header.loader` are not part of that
 * family. `data-table-group` and `data-table-select` travel two hops,
 * through `OrigamDataTableRows` to `OrigamDataTableGroupHeaderRow`.
 ********************************************************/
export interface IDataTableSlots<T = any> {
    /** Content above the table. */
    top?: () => any
    /** Replaces the whole table content; receives the table state and actions. */
    default?: (props: IDataTableSlotProps<T>) => any
    /** Content for the table's `<colgroup>`. */
    colgroup?: (props: IDataTableSlotProps<T>) => any
    /** Replaces the default header rows. */
    header?: (props: IDataTableHeadersSlotProps) => any
    /** Replaces the mobile header. */
    'header.mobile'?: (props: IDataTableHeadersSlotProps) => any
    /** Replaces the loading bar of the header. */
    'header.loader'?: () => any
    /** Extra content placed after the default header. */
    thead?: (props: IDataTableSlotProps<T>) => any
    /** Rows added at the start of the `<tbody>`. */
    prepend?: (props: IDataTableSlotProps<T>) => any
    /** Replaces the rows of the `<tbody>`. */
    body?: (props: IDataTableSlotProps<T>) => any
    /** Rows added at the end of the `<tbody>`. */
    append?: (props: IDataTableSlotProps<T>) => any
    /** Replaces the footer area below the table. */
    bottom?: () => any
    /** Replaces the loading row; the content must be a `<tr>`. */
    loading?: () => any
    /**
     * Replaces the row shown when there is no data; the content must be a
     * `<tr>`.
     */
    'no-data'?: () => any
    /** Replaces a whole data row; the content must be a `<tr>`. */
    item?: (props: IDataTableItemSlot<T>) => any
    /** Replaces a group header row. */
    'group-header'?: (props: IDataTableGroupHeaderSlot) => any
    /** Extra row rendered below an expanded row. */
    'expanded-row'?: (props: IDataTableItemBaseSlot<T>) => any
    /** Replaces the expand toggle of a group header row. */
    'data-table-group'?: (props: IDataTableGroupHeaderRowGroupSlot) => any
    /** Replaces the select-all checkbox of a group header row. */
    'data-table-select'?: (props: IDataTableGroupHeaderRowSelectSlot) => any
    [key: `item.${string}`]: ((props: IDataTableItemKey) => any) | undefined
    [key: `header.${string}`]: ((props: any) => any) | undefined
}
