import type { InjectionKey, ShallowRef } from 'vue'
import type { ILayoutProvide } from '../../interfaces/Commons/layout.interface'

export const ORIGAM_LAYOUT_KEY: InjectionKey<ILayoutProvide> = Symbol.for('origam:layout')
export const ORIGAM_LAYOUT_ITEM_KEY: InjectionKey<ShallowRef<{ id: string; }>> = Symbol.for('origam:layout-item')

export const ROOT_ZINDEX = 1000

/*********************************************************
 * LAYOUT_ID_PREFIX
 *
 * @description
 * Prefix of the generated layout id when no `id` is passed.
 *
 * @remarks
 * The uid is appended. Drawer teleports to `#{id}`, so the id is part of the
 * DOM contract.
 ********************************************************/
export const LAYOUT_ID_PREFIX = 'layout-'

/*********************************************************
 * NESTED_LAYOUT_ZINDEX_STEP
 *
 * @description
 * Z-index decrement applied to each NESTED layout relative to its parent
 * layout, so a sub-layout and everything it registers always stack below
 * the items of the layout hosting it.
 ********************************************************/
export const NESTED_LAYOUT_ZINDEX_STEP = 100

/*********************************************************
 * LAYOUT_ITEM_ZINDEX_STEP
 *
 * @description
 * Z-index slots reserved per registered layout item. Two, because each
 * item owns a surface AND the scrim painted directly underneath it
 * (see `LAYOUT_SCRIM_ZINDEX_OFFSET`).
 ********************************************************/
export const LAYOUT_ITEM_ZINDEX_STEP = 2

/*********************************************************
 * LAYOUT_SCRIM_ZINDEX_OFFSET
 *
 * @description
 * Offset between a layout item and its own scrim — the scrim always sits
 * exactly one z-index below the surface it dims.
 ********************************************************/
export const LAYOUT_SCRIM_ZINDEX_OFFSET = 1

/*********************************************************
 * LAYOUT_ITEM_HIDDEN_OFFSET
 *
 * @description
 * Translate percentage applied to an INACTIVE layout item to push it off
 * screen. 110 rather than 100 so a drawer's box-shadow / border is moved
 * out of the viewport too instead of bleeding along the edge.
 ********************************************************/
export const LAYOUT_ITEM_HIDDEN_OFFSET = -110

/*********************************************************
 * LAYOUT_OVERLAP_SEPARATOR
 *
 * @description
 * Separator of an `overlaps` entry — `"<top-id>:<bottom-id>"` declares
 * that the first item is allowed to overlap the second.
 ********************************************************/
export const LAYOUT_OVERLAP_SEPARATOR = ':'

/*********************************************************
 * LAYOUT_DEFAULT_OFFSET
 *
 * @description
 * Fallback reserved-space value emitted when `convertToUnit` cannot
 * resolve a side of the main rect (no item registered on that side).
 ********************************************************/
export const LAYOUT_DEFAULT_OFFSET = '0px'

/*********************************************************
 * LAYOUT_CLASS
 *
 * @description
 * CSS class of the layout root.
 ********************************************************/
export const LAYOUT_CLASS = 'origam-layout'
/*********************************************************
 * LAYOUT_FULL_HEIGHT_CLASS
 *
 * @description
 * CSS class of a layout that takes the full height.
 ********************************************************/
export const LAYOUT_FULL_HEIGHT_CLASS = 'origam-layout--full-height'

/*********************************************************
 * LAYOUT_POSITION_VARS
 *
 * @description
 * CSS variables holding the space reserved by drawers and toolbars
 * on each side of the layout.
 *
 * @remarks
 * Emitted on both the layout root and the main rect, read by Main, Snackbar
 * and Toolbar. `as const` keeps the computed style keys exact.
 ********************************************************/
export const LAYOUT_POSITION_VARS = {
    /*********************************************************
     * left
     *
     * @description
     * CSS variable holding the left offset of a layout item.
     ********************************************************/
    left: '--origam-layout---position-left',
    /*********************************************************
     * right
     *
     * @description
     * CSS variable holding the right offset of a layout item.
     ********************************************************/
    right: '--origam-layout---position-right',
    /*********************************************************
     * top
     *
     * @description
     * CSS variable holding the top offset of a layout item.
     ********************************************************/
    top: '--origam-layout---position-top',
    /*********************************************************
     * bottom
     *
     * @description
     * CSS variable holding the bottom offset of a layout item.
     ********************************************************/
    bottom: '--origam-layout---position-bottom'
} as const
