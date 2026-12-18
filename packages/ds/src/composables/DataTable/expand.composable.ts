import { inject, provide, toRef } from 'vue'
import { useVModel } from '../Commons/vModel.composable'

import { ORIGAM_DATA_TABLE_EXPAND_KEY } from '../../consts/DataTable/data-table.const'

import type { IDataTableExpandProps, IDataTableProvideExpanded } from '../../interfaces/DataTable/expand.interface'
import type { IDataTableItem } from '../../interfaces/DataTable/items.interface'

/*********************************************************
 * provideExpanded
 *
 * @description
 * Creates the "which rows are expanded" state of a data table and provides it to the rows below it.
 *
 * @description
 * Cree l'etat « quelles lignes sont depliees » d'un `<origam-data-table>` et
 * le `provide` sous `ORIGAM_DATA_TABLE_EXPAND_KEY`, pour que les lignes le
 * consomment sans que le tableau ait a le faire descendre par props.
 *
 * @description
 * L'etat est un `Set` de valeurs de ligne, expose en v-model via `useVModel`
 * avec conversion dans les deux sens : tableau cote consommateur, `Set` en
 * interne. Le consommateur n'a donc jamais a manipuler un `Set`.
 *
 * @description
 * Retourne `{ expand, expanded, expandOnClick, isExpanded, toggleExpand }` —
 * le meme objet que celui qui est fourni, pour que le composant appelant
 * puisse s'en servir directement sans re-injecter.
 *
 * @example
 * ```ts
 * import { provideExpanded } from 'origam/composables'
 *
 * // `props` stands for the props of the component being set up (IDataTableProps).
 *
 * // In the setup() of the table root: reads props.expanded / props.expandOnClick
 * // and provides the context to every descendant (read it with useExpanded()).
 * const { expanded, isExpanded, toggleExpand } = provideExpanded(props)
 * ```
 ********************************************************/
export function provideExpanded (props: IDataTableExpandProps): IDataTableProvideExpanded {
    const expandOnClick = toRef(props, 'expandOnClick')
    /*********************************************************
     * expanded
     *
     * @description
     * ⛔ PAS de `props.expanded` en 3e argument (#504). Il était évalué à
     * l'appel, donc pendant le `setup()` de l'appelant — avant que le
     * résolveur ADR-005 n'écrive — et c'était la seule chose qui rendait ce
     * composable « lecture précoce ».
     *
     * @description
     * Il ne servait à rien : `useVModel` amorce avec
     * `props[prop] !== undefined ? props[prop] : defaultValue`, si bien que
     * l'argument n'est consulté QUE quand la prop vaut `undefined` — cas où
     * il valait lui-même `undefined`, puisqu'il l'avait lue au setup.
     *
     * @description
     * Mesuré, cas du thème compris : `vmodel-default-value.spec.ts`.
     ********************************************************/
    const expanded = useVModel(props, 'expanded', undefined, v => {
        return new Set(v)
    }, v => {
        return [...v.values()]
    })

    const expand = (item: IDataTableItem, value: boolean) => {
        const newExpanded = new Set(expanded.value)

        if (!value) {
            newExpanded.delete(item.value)
        } else {
            newExpanded.add(item.value)
        }

        expanded.value = newExpanded
    }
    const isExpanded = (item: IDataTableItem) => {
        return expanded.value.has(item.value)
    }
    const toggleExpand = (item: IDataTableItem) => {
        expand(item, !isExpanded(item))
    }

    const data = {expand, expanded, expandOnClick, isExpanded, toggleExpand}

    provide(ORIGAM_DATA_TABLE_EXPAND_KEY, data)

    return data
}

/*********************************************************
 * useExpanded
 *
 * @description
 * Consumer side of `provideExpanded`: returns the expansion state provided by the ancestor
 * `<origam-data-table>`. It throws when no ancestor provided it.
 *
 * Cote consommateur de `provideExpanded` : recupere l'etat de depliage fourni
 * par le `<origam-data-table>` ancetre.
 *
 * @description
 * ⛔ LEVE si aucun ancetre ne l'a fourni (`Missing expand!`), plutot que de
 * retourner `undefined`. Un composant de ligne utilise hors d'un tableau est
 * une erreur de montage, pas un cas a gerer : echouer bruyamment au montage
 * vaut mieux qu'un `isExpanded` qui repond toujours `false` sans rien dire.
 *
 * @example
 * ```ts
 * import { useExpanded } from 'origam/composables'
 * import type { IDataTableItem } from 'origam/interfaces'
 *
 * // In a descendant of the table root. Throws 'Missing expand!' when no
 * // ancestor called provideExpanded().
 * const { isExpanded, toggleExpand, expandOnClick } = useExpanded()
 *
 * // A plain function, to be called directly (not a handler factory):
 * const onRowActivate = (item: IDataTableItem) => {
 *     if (expandOnClick.value) toggleExpand(item)
 * }
 * ```
 *
 * @example Custom expand cell using useExpanded
 * ```vue
 * <script setup lang="ts">
 * import { useExpanded } from 'origam/composables'
 * import type { IDataTableItem } from 'origam/interfaces'
 *
 * const { isExpanded, toggleExpand } = useExpanded()
 *
 * defineProps<{ item: IDataTableItem }>()
 * </script>
 *
 * <template>
 *   <origam-btn
 *     :icon="isExpanded(item) ? 'mdi-chevron-up' : 'mdi-chevron-down'"
 *     @click="toggleExpand(item)"
 *   />
 * </template>
 * ```
 ********************************************************/
export function useExpanded () {
    const data = inject(ORIGAM_DATA_TABLE_EXPAND_KEY)

    if (!data) throw new Error('Missing expand!')

    return data
}
