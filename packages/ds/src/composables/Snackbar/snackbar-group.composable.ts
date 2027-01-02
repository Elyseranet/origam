import type { Ref } from 'vue'
import { SNACKBAR_GROUP_DEFAULT_ID } from '../../consts/Snackbar/snackbar-group.const'
import type { ISnackbarGroupItem, ISnackbarGroupItemOptions } from '../../interfaces/Snackbar/snackbar-group-item.interface'
import type { IUseSnackbarGroupOptions, IUseSnackbarGroupReturn } from '../../interfaces/Snackbar/snackbar-group.interface'
import { armTimer, clearTimer, generateId, getStore } from '../../utils/Snackbar/snackbar-group.util'

export type { IUseSnackbarGroupOptions, IUseSnackbarGroupReturn } from '../../interfaces/Snackbar/snackbar-group.interface'

/*********************************************************
 * useSnackbarGroup
 *
 * @description
 * Public API of the snackbar stack: returns `items`, `notify`, `dismiss` and `dismissAll` for
 * a named stack. The `items` ref is shared with the matching `<OrigamSnackbarGroup id="…">`,
 * so each call with the same `id` reads and writes the same list.
 *
 * Public API. Returns an interface to push / pop items
 * from a named stack. The returned `items` ref is the
 * same reactive reference shared with the matching
 * `<OrigamSnackbarGroup id="…">` instance, so direct
 * mutation outside of `notify` / `dismiss` is discouraged.
 * @description
 * The store singleton (`getStore` / `generateId` / `clearTimer`) lives
 * in `utils/Snackbar/snackbar-group.util.ts`, shared with
 * `useSnackbarGroupInternal` (own file) — both hooks address the same
 * per-id stack and must never own separate copies of it.
 *
 * @example
 * ```ts
 * import { useSnackbarGroup } from 'origam/composables'
 *
 * // Needs an <origam-snackbar-group> mounted with the same id (default id here).
 * const { items, notify, dismiss, dismissAll } = useSnackbarGroup({ max: 3, defaultDuration: 4000 })
 *
 * const id = notify({ message: 'Saved' })   // returns the id of the snackbar
 * dismiss(id)
 * dismissAll()
 * ```
 *
 * @example Named stack with bounded capacity
 * ```vue
 * <!-- app.vue — register the rendering component once -->
 * <origam-snackbar-group id="alerts" :max="3" />
 *
 * <!-- any.vue — address the same stack by id -->
 * <script setup lang="ts">
 * import { useSnackbarGroup } from 'origam/composables'
 *
 * const { notify, dismissAll } = useSnackbarGroup({ id: 'alerts', max: 3 })
 * </script>
 * ```
 ********************************************************/
export function useSnackbarGroup (options: IUseSnackbarGroupOptions = {}): IUseSnackbarGroupReturn {
    const id = options.id ?? SNACKBAR_GROUP_DEFAULT_ID
    const state = getStore(id)

    const dismiss = (itemId: string): void => {
        const index = state.items.value.findIndex(item => item.id === itemId)

        if (index === -1) return

        const [removed] = state.items.value.splice(index, 1)

        clearTimer(state, itemId)
        removed?.onDismiss?.()
    }

    const scheduleAutoDismiss = (itemId: string, duration: number): void => {
        if (duration <= 0) return
        if (typeof window === 'undefined') return

        armTimer(state, itemId, duration, () => dismiss(itemId))
    }

    const notify = (opts: ISnackbarGroupItemOptions): string => {
        const itemId = generateId(state)
        /*********************************************************
         * Duration
         *
         * @description
         * The one of the item, else the `defaultDuration` of this call, else
         * the one registered by the mounted `<origam-snackbar-group>`, itself
         * `SNACKBAR_GROUP_DEFAULT_DURATION` by default.
         ********************************************************/
        const duration = opts.duration ?? options.defaultDuration ?? state.defaultDuration.value

        const item: ISnackbarGroupItem = {
            ...opts,
            id: itemId,
            createdAt: Date.now()
        }

        state.items.value.push(item)

        /*********************************************************
         * Max
         *
         * @description
         * The oldest item leaves first. The `max` of the component only caps
         * the visible items; this one prevents the list from growing without
         * limit.
         ********************************************************/
        if (options.max != null && state.items.value.length > options.max) {
            const evicted = state.items.value.shift()

            if (evicted) {
                clearTimer(state, evicted.id)
                evicted.onDismiss?.()
            }
        }

        scheduleAutoDismiss(itemId, duration)

        return itemId
    }

    const dismissAll = (): void => {
        /*********************************************************
         * Ids first
         *
         * @description
         * `dismiss` changes the list while it is read.
         ********************************************************/
        const ids = state.items.value.map(item => item.id)
        ids.forEach(dismiss)
    }

    /*********************************************************
     * Read-only by type
     *
     * @description
     * The raw ref is returned, and the `ReadonlyArray` type carries the
     * contract: items change through `notify`, `dismiss` and `dismissAll`
     * only.
     ********************************************************/
    return {
        items: state.items as Ref<ReadonlyArray<ISnackbarGroupItem>>,
        notify,
        dismiss,
        dismissAll
    }
}
