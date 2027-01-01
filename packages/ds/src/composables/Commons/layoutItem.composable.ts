import type { ComputedRef, CSSProperties, Ref } from 'vue'
import { computed, inject, onActivated, onBeforeUnmount, onDeactivated, provide, shallowRef } from 'vue'
import { ORIGAM_LAYOUT_ITEM_KEY, ORIGAM_LAYOUT_KEY } from '../../consts/Commons/layout.const'
import type { TDirectionBoth } from '../../types/Commons/anchor.type'
import { getCurrentInstance, getUid } from '../../utils/Commons/getCurrentInstance.util'

/*********************************************************
 * useLayoutItem
 *
 * @description
 * Registers a component (BottomNav, AppBar, Drawer…) as an item of the
 * nearest `ORIGAM_LAYOUT_KEY` layout provided by `useCreateLayout`.
 * Falls back to inert styles when no layout provider is present so the
 * component still renders standalone (stories, modal previews, tests).
 * Independent from `useLayout` / `useCreateLayout` at the call level
 * (no direct function dependency) — the three only share the
 * `ORIGAM_LAYOUT_KEY` provide/inject contract.
 *
 * @param options Reactive description of the item: id, order,
 * position, sizes and active state.
 ********************************************************/
export function useLayoutItem (options: {
    id: string | undefined
    order: Ref<number>
    position: Ref<TDirectionBoth>
    layoutSize: Ref<number | string>
    elementSize: Ref<number | string | undefined>
    active: Ref<boolean> | ComputedRef<boolean>
    disableTransitions?: Ref<boolean>
    absolute: Ref<boolean | undefined>
}) {
    const layout = inject(ORIGAM_LAYOUT_KEY)

    /*********************************************************
     * Without a layout provider
     *
     * @description
     * Inert styles are returned, so a component such as `OrigamAppBar` still
     * renders on its own.
     ********************************************************/
    if (!layout) {
        return {
            layoutItemStyles: computed<CSSProperties>(() => ({})),
            layoutRect: shallowRef(undefined),
            layoutItemScrimStyles: computed<CSSProperties>(() => ({})),
            layoutId: 'origam-layout-orphan'
        }
    }

    const id = options.id ?? `layout-item-${getUid()}`

    const vm = getCurrentInstance('useLayoutItem')

    provide(ORIGAM_LAYOUT_ITEM_KEY, shallowRef({id}))

    const isKeptAlive = shallowRef(false)
    onDeactivated(() => {
        isKeptAlive.value = true
    })
    onActivated(() => {
        isKeptAlive.value = false
    })

    const {
        layoutItemStyles,
        layoutItemScrimStyles
    } = layout.register(vm, {
        ...options,
        active: computed(() => isKeptAlive.value ? false : options.active.value),
        id
    })

    onBeforeUnmount(() => {
        layout.unregister(id)
    })

    return {
        layoutItemStyles,
        layoutRect: layout.layoutRect,
        layoutItemScrimStyles,
        layoutId: layout.layoutId
    }
}
