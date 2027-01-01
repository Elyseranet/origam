import type { IListActivatorProps } from './list-group-activator.interface'
import type { IActiveProps } from '../Commons/active.interface'
import type { IAdjacentProps } from '../Commons/adjacent.interface'
import type {
    IBgColorProps,
    IColorProps
} from '../Commons/color.interface'
import type { IBorderProps } from '../Commons/border.interface'
import type {
    ICommonsComponentProps,
    ITagProps
} from '../Commons/commons.interface'
import type { IHoverProps } from '../Commons/hover.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'

import type { TIcon } from '../../types/Icon/icon.type'

/*********************************************************
 * IListGroupProps
 *
 * @description
 * ⛔ `active` est retire d'`IActiveProps` — pas oublie, ECARTE. La ligne
 * d'activation du groupe lie `:active="isOpen"` en dur : son etat actif EST
 * son etat ouvert, par construction. Un consommateur qui passait `active`
 * n'obtenait donc rien, et rien ne le lui disait.
 *
 * @description
 * `activeClass` reste, lui : il est bien consomme.
 *
 * @description
 * Pour piloter l'ouverture, c'est `v-model` sur le groupe qu'il faut
 * utiliser. Issue #550, critere C1.
 ********************************************************/
export interface IListGroupProps extends ITagProps, ICommonsComponentProps, IColorProps, IBgColorProps, IPaddingProps, IMarginProps, IBorderProps, IRoundedProps, IAdjacentProps, Omit<IActiveProps, 'active'>, IHoverProps {
    collapseIcon?: TIcon
    expandIcon?: TIcon
    fluid?: boolean
    title?: string
    value?: any
}

/** Emits fired by `<OrigamListGroup>` — click on the activator chrome
 *  (used by parents to toggle the open state). */
export interface IListGroupEmits {
    /*********************************************************
     * click:activator
     *
     * @description
     * Fired when the user clicks the activator header. Carries the raw MouseEvent. The group toggles its
     * own open state; this emit is for external listeners.
     ********************************************************/
    (e: 'click:activator', payload: { open: boolean; event: Event }): void
}

/** Scope forwarded to `<OrigamListGroup>`'s `activator` slot (and
 *  forwarded straight through by `<OrigamList>` / `<OrigamListChildren>`'s
 *  own `groupActivator` slot). */
export interface IListGroupActivatorSlotProps {
    /*****************************************************
     * events
     *
     * @description
     * Event listeners that toggle the group.
     ****************************************************/
    events: Record<string, unknown>
    /*****************************************************
     * props
     *
     * @description
     * Attributes to bind on the activator element.
     ****************************************************/
    props: IListActivatorProps
    /*****************************************************
     * isOpen
     *
     * @description
     * Whether the group is open.
     ****************************************************/
    isOpen: boolean
    /*****************************************************
     * toggleIcon
     *
     * @description
     * Icon matching the current open state.
     ****************************************************/
    toggleIcon?: TIcon
}

/** Slot signatures for `<OrigamListGroup>`. */
export interface IListGroupSlots {
    /*****************************************************
     * default
     *
     * @description
     * Replaces the whole group (activator and items).
     ****************************************************/
    default?: () => any
    /*****************************************************
     * activator
     *
     * @description
     * Replaces the row that opens and closes the group.
     ****************************************************/
    activator?: (data: IListGroupActivatorSlotProps) => any
    /*****************************************************
     * items
     *
     * @description
     * Rows shown when the group is open.
     ****************************************************/
    items?: () => any
}
