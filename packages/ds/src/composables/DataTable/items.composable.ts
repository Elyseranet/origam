import { computed, Ref } from 'vue'
import type { IInternalDataTableHeader } from '../../interfaces/DataTable/data-table-header.interface'
import type { IDataTableItemsProps } from '../../interfaces/DataTable/items.interface'

import { transformDataTableItems } from '../../utils/DataTable/items.util'

/*********************************************************
 * useDataTableItems
 *
 * @description
 * Transforme les donnees brutes de `props.items` en lignes internes de
 * `<origam-data-table>`, via `transformDataTableItems`. Retourne `{ items }`.
 *
 * @description
 * Depend des COLONNES autant que des donnees : la transformation extrait une
 * valeur par colonne declaree. Les colonnes sont donc passees en `Ref` et non
 * en valeur, pour que le calcul se refasse quand elles changent — un tableau
 * dont les colonnes sont dynamiques recalculerait sinon ses lignes sur
 * l'ancien jeu.
 *
 * @example
 * ```ts
 * import { createHeaders, useDataTableItems } from 'origam/composables'
 *
 * // `props` stands for the props of the component being set up (IDataTableProps).
 *
 * const { columns } = createHeaders(props)
 *
 * // props.items turned into IDataTableItem rows (key, index, columns, raw).
 * const { items } = useDataTableItems(props, columns)
 * ```
 *
 * @param props Table props providing `items` and how to read them.
 * @param columns Columns, used to extract one value per column.
 ********************************************************/
export function useDataTableItems (props: IDataTableItemsProps, columns: Ref<Array<IInternalDataTableHeader>>) {
    const items = computed(() => transformDataTableItems(props, props.items, columns.value))

    return {items}
}
