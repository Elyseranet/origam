import type { ComponentInternalInstance, ComputedRef, CSSProperties, Ref } from 'vue'
import type { ICommonsComponentProps } from './commons.interface'

import type { TDirectionBoth } from '../../types/Commons/anchor.type'

/*********************************************************
 * ILayoutProvide / ILayer / ILayerItem / ILayoutItemProps
 *
 * @description
 * Genuinely transverse — consumed via `useLayoutItem` /
 * `useCreateLayout` (composables/Commons/layout.composable.ts) by
 * App(Bar), BottomNav, Drawer, and SystemBar, none of which belong to
 * the Layout family. Stay here.
 *
 * @description
 * `ILayoutProps` (the actual `<OrigamLayout>` props, single consumer)
 * moved out to `interfaces/Layout/layout.interface.ts` under issue
 * #364 — it was the one symbol in this file that was NOT transverse.
 ********************************************************/
export interface ILayoutProvide {
    register: (
        vm: ComponentInternalInstance,
        options: {
            id: string
            order: Ref<number>
            position: Ref<TDirectionBoth>
            layoutSize: Ref<number | string>
            elementSize: Ref<number | string | undefined>
            active: Ref<boolean>
            disableTransitions?: Ref<boolean>
            absolute: Ref<boolean | undefined>
        }
    ) => {
        layoutItemStyles: Ref<CSSProperties>
        layoutItemScrimStyles: Ref<CSSProperties>
        zIndex: Ref<number>
    }
    unregister: (id: string) => void
    mainRect: Ref<ILayer>
    mainStyles: Ref<CSSProperties>
    getLayoutItem: (id: string) => ILayerItem | undefined
    items: Ref<Array<ILayerItem>>
    layoutRect: Ref<DOMRectReadOnly | undefined>
    rootZIndex: Ref<number>
    layoutId: ComputedRef<string>
}

export interface ILayer {
    top: number
    bottom: number
    left: number
    right: number
}

export interface ILayerItem extends ILayer {
    id: string
    size: number
    position: TDirectionBoth
}

export interface ILayoutItemProps extends ICommonsComponentProps {
    /*********************************************************
     * name
     *
     * @description
     * Identifier of the item in the layout.
     ********************************************************/
    name?: string
    /*********************************************************
     * order
     *
     * @description
     * Stacking order of the item in the parent layout. When omitted, one is derived
     * automatically.
     *
     * @remarks
     * Keep it optional: requiring it raised `[Vue warn]: Missing required
     * prop` on every standalone Drawer, BottomNav or AppBar.
     ********************************************************/
    order?: string | number
    /*********************************************************
     * absolute
     *
     * @description
     * Positions the item `absolute` instead of `fixed`.
     ********************************************************/
    absolute?: boolean
    /*********************************************************
     * location
     *
     * @description
     * Side of the layout the item is docked to.
     ********************************************************/
    location?: TDirectionBoth
}
