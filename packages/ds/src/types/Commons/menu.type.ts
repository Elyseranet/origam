import type { IOverlayProps } from '../../interfaces/Commons/overlay.interface'
import type { IListProps } from '../../interfaces/List/list.interface'
import type { IListItemProps } from '../../interfaces/List/list-item.interface'

/*********************************************************
 * TMenuOverlayProps
 *
 * @description
 * Overlay props accepted by the menu.
 ********************************************************/
export type TMenuOverlayProps = Omit<IOverlayProps, 'absolute'>

/*********************************************************
 * TMenuListProps
 *
 * @description
 * List props accepted by the menu.
 ********************************************************/
export type TMenuListProps = Omit<IListProps, 'limit' | 'expanded' | 'columns' | 'collapseIcon' | 'itemValue' | 'mandatory' | 'openStrategy' | 'opened' | 'returnObject' | 'selectStrategy' | 'selected' | 'valueComparator' | 'active' | 'activeClass' | 'hover' | 'hoverClass' | 'tag'>

/*********************************************************
 * TMenuListItemProps
 *
 * @description
 * List item props accepted by the menu.
 ********************************************************/
export type TMenuListItemProps = Omit<IListItemProps, 'prependIcon' | 'appendIcon' | 'prependAvatar' | 'appendAvatar' | 'prependAriaLabel' | 'appendAriaLabel' | 'active' | 'activeClass' | 'exact' | 'hover' | 'hoverClass' | 'href' | 'link' | 'replace' | 'subtitle' | 'tag' | 'to'>
