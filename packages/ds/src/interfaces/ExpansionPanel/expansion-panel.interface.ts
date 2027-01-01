import type { Ref } from 'vue'

import type { IActiveProps } from '../Commons/active.interface'
import type {
    IBgColorProps,
    IColorProps
} from '../Commons/color.interface'
import type { IBorderProps } from '../Commons/border.interface'
import type {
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
import type {
    IGroupEmits,
    IGroupItemProps,
    IGroupItemProvide
} from '../Commons/group.interface'
import type { IHoverProps } from '../Commons/hover.interface'
import type { ILazyProps } from '../Commons/lazy.interface'
import type { ILoaderProps } from '../Commons/loader.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'

export interface IExpansionPanelProps extends ITagProps, ICommonsComponentProps, IDensityProps, IColorProps, IBgColorProps, IBorderProps, IPaddingProps, IMarginProps, IElevationProps, IRoundedProps, IGroupItemProps, IExpansionPanelHeaderProps, IExpansionPanelContentProps, ILazyProps, ILoaderProps, IActiveProps, IHoverProps {
}

/*********************************************************
 * IExpansionPanelGroupItemProvide
 *
 * @description
 * What an expansion panel shares with its header and content: its group
 * selection state and the DOM ids that link them for assistive technologies.
 *
 * @remarks
 * Header and content do not register in a group, they inject this object.
 * Each writes its own resolved id and reads the other's: guessing from the
 * generated naming scheme breaks as soon as either gets an `id` prop.
 ********************************************************/
export interface IExpansionPanelGroupItemProvide extends IGroupItemProvide {
    /*****************************************************
     * headerId
     *
     * @description
     * DOM id of the header, referenced by the content.
     ****************************************************/
    headerId: Ref<string | undefined>
    /*****************************************************
     * contentId
     *
     * @description
     * DOM id of the content, referenced by the header.
     ****************************************************/
    contentId: Ref<string | undefined>
    /*****************************************************
     * uid
     *
     * @description
     * Unique id of the panel.
     ****************************************************/
    uid: string
}

/** Emits fired by `<OrigamExpansionPanel>` — group membership lifecycle. */
export interface IExpansionPanelEmits extends IGroupEmits {}

/** Slot signatures for `<OrigamExpansionPanel>`. `header` / `wrapper`
 *  receive the filtered props forwarded to the nested
 *  `<OrigamExpansionPanelHeader>` / `<OrigamExpansionPanelContent>`;
 *  `prepend` / `title` / `append` receive that header's own slot scope
 *  (they're forwarded straight through to it). */
export interface IExpansionPanelSlots {
    /*****************************************************
     * loader
     *
     * @description
     * Replaces the loading indicator.
     ****************************************************/
    loader?: () => any
    /*****************************************************
     * header
     *
     * @description
     * Replaces the panel header; receives its props.
     ****************************************************/
    header?: (props: Partial<IExpansionPanelHeaderProps>) => any
    /*****************************************************
     * prepend
     *
     * @description
     * Content before the header title.
     ****************************************************/
    prepend?: (data: IExpansionPanelHeaderSlotProps) => any
    /*****************************************************
     * title
     *
     * @description
     * Replaces the header title.
     ****************************************************/
    title?: (data: IExpansionPanelHeaderSlotProps) => any
    /*****************************************************
     * append
     *
     * @description
     * Content after the header title.
     ****************************************************/
    append?: (data: IExpansionPanelHeaderSlotProps) => any
    /*****************************************************
     * wrapper
     *
     * @description
     * Replaces the panel content block; receives its props.
     ****************************************************/
    wrapper?: (props: Partial<IExpansionPanelContentProps>) => any
    /*****************************************************
     * default
     *
     * @description
     * Body of the panel.
     ****************************************************/
    default?: () => any
}
