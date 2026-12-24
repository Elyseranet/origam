import type { IOverlayProps } from '../../interfaces/Overlay/overlay.interface'
import type { IListProps } from '../../interfaces/List/list.interface'
import type { IListItemProps } from '../../interfaces/List/list-item.interface'
import OrigamMenu from '../../components/Menu/OrigamMenu.vue'

export type TOrigamMenu = InstanceType<typeof OrigamMenu>

/*********************************************************
 * Omitted props (#752)
 *
 * @description
 * The omitted keys never had any effect on this component.
 ********************************************************/
export type TMenuOverlayProps = Omit<IOverlayProps, 'absolute'>

export type TMenuListProps = Omit<IListProps, 'limit' | 'expanded' | 'columns' | 'collapseIcon' | 'itemValue' | 'mandatory' | 'openStrategy' | 'opened' | 'returnObject' | 'selectStrategy' | 'selected' | 'valueComparator' | 'active' | 'activeClass' | 'hover' | 'hoverClass' | 'tag'>

export type TMenuListItemProps = Omit<IListItemProps, 'prependIcon' | 'appendIcon' | 'prependAvatar' | 'appendAvatar' | 'prependAriaLabel' | 'appendAriaLabel' | 'active' | 'activeClass' | 'exact' | 'hover' | 'hoverClass' | 'href' | 'link' | 'replace' | 'subtitle' | 'tag' | 'to'>
