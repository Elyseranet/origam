import { inject } from 'vue'
import { ORIGAM_LIST_KEY } from '../../consts/List/list.const'

/*********************************************************
 * useList
 *
 * @description
 * Reads the nearest `ORIGAM_LIST_KEY` injection provided by
 * `useCreateList`, or `null` when rendered outside a list.
 * Independent from `useCreateList` at the call level (no direct
 * function dependency) — the two only share the `ORIGAM_LIST_KEY`
 * provide/inject contract.
 *
 * @example
 * ```ts
 * import { useList } from 'origam/composables'
 *
 * // In a list item: the context provided by the closest list, or null outside a list.
 * const list = useList()
 * const role = list?.itemRole.value
 * ```
 *
 * @example Read list context in a custom item
 * ```vue
 * <script setup lang="ts">
 * import { useList } from 'origam/composables'
 *
 * const list = useList()
 * // null when used outside OrigamList
 * const hasPrepend = list?.hasPrepend ?? false
 * </script>
 * ```
 ********************************************************/
export function useList () {
    return inject(ORIGAM_LIST_KEY, null)
}
