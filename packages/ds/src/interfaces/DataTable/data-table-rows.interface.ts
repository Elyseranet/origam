import type {
    IDataTableGroup,
    IDataTableGroupHeaderRowGroupSlot,
    IDataTableGroupHeaderRowSelectSlot,
    IDataTableGroupHeaderSlot
} from './group.interface'
import type {
    IDataTableHeaderCellColumnSlot,
    IDataTableItem,
    IDataTableItemBaseSlot,
    IDataTableItemKey,
    IDataTableItemSlot
} from './items.interface'
import type { IDisplayProps } from '../Commons/display.interface'
import type { ILoaderProps } from '../Commons/loader.interface'

import type {
    TDataTableCell,
    TDataTableRow
} from '../../types/DataTable/data-table.type'

/*********************************************************
 * IDataTableRowsProps
 *
 * @description
 * Props for `<OrigamDataTableRows>` — the only consumer. Split out of
 * `interfaces/DataTable/row.interface.ts` under issue #364, which used
 * to hold two distinct component surfaces (Rows / Row) in one file.
 ********************************************************/
/*********************************************************
 * IDataTableRowsProps
 *
 * @description
 * ⛔ `class`, `style` et `tag` sont RETIRES de la surface heritee de
 * `ILoaderProps` (qui etend lui-meme `ICommonsComponentProps` et
 * `ITagProps`). `<OrigamDataTableRows>` rend un FRAGMENT — jusqu'a cinq
 * `<tr>` squelettes, ou une ligne par item — sans racine unique, donc sans
 * rien sur quoi Vue puisse appliquer un fallthrough. `tag` n'a pas d'objet
 * non plus : le contenu d'un `<tbody>` ne peut etre qu'un `<tr>`.
 *
 * @description
 * Les declarer etait PIRE que de les omettre : une prop declaree sort de
 * `$attrs`, donc un consommateur qui ecrivait `class="x"` perdait sa classe
 * en silence, sans meme l'avertissement « Extraneous non-props attributes »
 * que Vue emet sur un fragment. Mesure : `packages/tests/TU/components/
 * DataTable/data-table-rows-dead-props.spec.ts`. Meme cas structurel
 * qu'`<OrigamDefaultsProvider>`, dont le template est un `<slot/>` nu.
 * Issue #550, critere C1.
 *
 * @description
 * `id` reste : il sert de racine aux identifiants de ligne generes
 * (`${id}-row-${index}`, `${id}-skeleton-row-${index}`). `color` reste et
 * est desormais CABLE — il peint la ligne de chargement et la ligne
 * « aucune donnee » via `useTextColor`, ce que le controle « Loader Color »
 * de la story annoncait deja sans effet.
 ********************************************************/
export interface IDataTableRowsProps extends Omit<ILoaderProps, 'class' | 'style' | 'tag'>, IDisplayProps {
    hideNoData?: boolean
    items?: Array<IDataTableItem | IDataTableGroup> | readonly (IDataTableItem | IDataTableGroup)[]
    noDataText?: string
    rowProps?: TDataTableRow<any>,
    cellProps?: TDataTableCell<any>
}

/*********************************************************
 * IDataTableRowsSlots
 *
 * @description
 * Slots of `<OrigamDataTableRows>`: loading, no-data, item, group and
 * expanded rows, plus the per-column `item.{key}` cells.
 *
 * @remarks
 * `data-table-group` and `data-table-select` are only forwarded to
 * `OrigamDataTableGroupHeaderRow`; `item.{key}` and the mobile column titles
 * to `OrigamDataTableRow`.
 ********************************************************/
export interface IDataTableRowsSlots<T = any> {
    /*****************************************************
     * loading
     *
     * @description
     * Replaces the loading row.
     ****************************************************/
    loading?: () => any
    /*********************************************************
     * no-data
     *
     * @description
     * Content shown when there is no row.
     ********************************************************/
    'no-data'?: () => any
    /*********************************************************
     * group-header
     *
     * @description
     * Replaces the header row of a group.
     ********************************************************/
    'group-header'?: (props: IDataTableGroupHeaderSlot) => any
    /*****************************************************
     * item
     *
     * @description
     * Replaces a whole data row; the content must be a `<tr>`.
     ****************************************************/
    item?: (props: IDataTableItemSlot<T>) => any
    /*********************************************************
     * expanded-row
     *
     * @description
     * Content of an expanded row.
     ********************************************************/
    'expanded-row'?: (props: IDataTableItemBaseSlot<T>) => any
    /*****************************************************
     * data-table-group
     *
     * @description
     * Replaces the expand toggle of a group header row.
     ****************************************************/
    'data-table-group'?: (props: IDataTableGroupHeaderRowGroupSlot) => any
    /*****************************************************
     * data-table-select
     *
     * @description
     * Replaces the select-all checkbox of a group header row.
     ****************************************************/
    'data-table-select'?: (props: IDataTableGroupHeaderRowSelectSlot) => any
    [key: `item.${string}`]: ((props: IDataTableItemKey) => any) | undefined
    [key: `header.${string}`]: ((props: IDataTableHeaderCellColumnSlot) => any) | undefined
}

/*********************************************************
 * IDataTableRowsEmits
 *
 * @description
 * Events of `<OrigamDataTableRows>`: `expand` and `select`, re-emitted
 * unchanged from each row.
 *
 * @remarks
 * Group interaction goes through the shared provide/inject state
 * (`useExpanded`, `useSelection`, `useGroupBy`) and forwarded attrs;
 * `expand` / `select` are row events only this component can carry up.
 ********************************************************/
export interface IDataTableRowsEmits {
    /*********************************************************
     * expand
     *
     * @description
     * A row was expanded or collapsed.
     ********************************************************/
    (e: 'expand', payload?: { item: IDataTableItem, value: boolean }): void
    /*********************************************************
     * select
     *
     * @description
     * A row was selected or unselected.
     ********************************************************/
    (e: 'select', payload?: { item: IDataTableItem, value: boolean }): void
}
