import type { IActiveProps } from '../Commons/active.interface'
import type {
    IBgColorProps,
    IColorProps
} from '../Commons/color.interface'
import type { IBorderProps } from '../Commons/border.interface'
import type {
    ICommonsComponentEmits,
    ICommonsComponentProps,
    ITagProps
} from '../Commons/commons.interface'
import type { IDensityProps } from '../Commons/density.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type { IExpansionPanelContentProps } from './expansion-panel-content.interface'
import type {
    IExpansionPanelHeaderProps,
    IExpansionPanelHeaderSlotProps
} from './expansion-panel-header.interface'
import type { IExpansionPanelProps } from './expansion-panel.interface'
import type { IGroupProps } from '../Commons/group.interface'
import type { IHoverProps } from '../Commons/hover.interface'
import type { ILazyProps } from '../Commons/lazy.interface'
import type { ILoaderProps } from '../Commons/loader.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'

import type { TIcon } from '../../types/Icon/icon.type'

export interface IExpansionPanelsProps extends IColorProps, IBgColorProps, ITagProps, ICommonsComponentProps, IGroupProps, IDensityProps, IRoundedProps, IBorderProps, IPaddingProps, IMarginProps, ILazyProps, ILoaderProps, IElevationProps, IActiveProps, IHoverProps {
    flat?: boolean
    items?: Array<IExpansionPanelProps>
    accordion?: boolean
    popout?: boolean
    inset?: boolean
    expandIcon?: TIcon
    collapseIcon?: TIcon
    hideActions?: boolean
}

/** Emits fired by `<OrigamExpansionPanels>` — v-model on the active panel set. */
export interface IExpansionPanelsEmits extends ICommonsComponentEmits {}

/** Scope forwarded to the per-item `item.{index}` / `item` slots. */
export interface IExpansionPanelsItemSlotProps {
    /*****************************************************
     * collapseIcon
     *
     * @description
     * Collapse icon set on the panels container.
     ****************************************************/
    collapseIcon?: TIcon
    /*****************************************************
     * expandIcon
     *
     * @description
     * Expand icon set on the panels container.
     ****************************************************/
    expandIcon?: TIcon
    /*****************************************************
     * hideActions
     *
     * @description
     * Whether the expand icons are hidden.
     ****************************************************/
    hideActions?: boolean
    /*****************************************************
     * item
     *
     * @description
     * Panel definition taken from `items`.
     ****************************************************/
    item: IExpansionPanelProps
    /*****************************************************
     * index
     *
     * @description
     * Position of the panel in `items`.
     ****************************************************/
    index: number
}

/**
 * Slot signatures for `<OrigamExpansionPanels>`.
 *
 * Per-panel overrides are only known at runtime (`item-{index}` and the
 * per-panel `header` / `prepend` / `title` / `append` / `wrapper` /
 * `content` forwards), so they're expressed as template-literal index
 * signatures alongside the un-indexed fallback names the template also
 * checks (`slots[\`header.${index}\`] || slots.header`, …).
 */
export interface IExpansionPanelsSlots {
    /*****************************************************
     * default
     *
     * @description
     * Replaces all panels.
     ****************************************************/
    default?: () => any
    /*****************************************************
     * item
     *
     * @description
     * Replaces each panel built from `items`.
     ****************************************************/
    item?: (data: IExpansionPanelsItemSlotProps) => any
    /*****************************************************
     * header
     *
     * @description
     * Replaces the header of every panel; `header.{index}` targets one.
     ****************************************************/
    header?: (props: Partial<IExpansionPanelHeaderProps>) => any
    /*****************************************************
     * prepend
     *
     * @description
     * Content before every header title; `prepend.{index}` targets one.
     ****************************************************/
    prepend?: (data: IExpansionPanelHeaderSlotProps) => any
    /*****************************************************
     * title
     *
     * @description
     * Replaces every header title; `title.{index}` targets one.
     ****************************************************/
    title?: (data: IExpansionPanelHeaderSlotProps) => any
    /*****************************************************
     * append
     *
     * @description
     * Content after every header title; `append.{index}` targets one.
     ****************************************************/
    append?: (data: IExpansionPanelHeaderSlotProps) => any
    /*****************************************************
     * wrapper
     *
     * @description
     * Replaces the content block of every panel; `wrapper.{index}` targets one.
     ****************************************************/
    wrapper?: (props: Partial<IExpansionPanelContentProps>) => any
    /*****************************************************
     * content
     *
     * @description
     * Body of every panel; `content.{index}` targets one.
     ****************************************************/
    content?: () => any
    [key: `item.${number}`]: ((data: IExpansionPanelsItemSlotProps) => any) | undefined
    [key: `header.${number}`]: ((props: Partial<IExpansionPanelHeaderProps>) => any) | undefined
    [key: `prepend.${number}`]: ((data: IExpansionPanelHeaderSlotProps) => any) | undefined
    [key: `title.${number}`]: ((data: IExpansionPanelHeaderSlotProps) => any) | undefined
    [key: `append.${number}`]: ((data: IExpansionPanelHeaderSlotProps) => any) | undefined
    [key: `wrapper.${number}`]: ((props: Partial<IExpansionPanelContentProps>) => any) | undefined
    [key: `content.${number}`]: (() => any) | undefined
}
