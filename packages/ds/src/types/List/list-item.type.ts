import OrigamListItem from '../../components/List/OrigamListItem.vue'
import { LIST_ITEM_ROLE, LIST_ITEM_TYPE } from '../../enums/List/list-item.enum'

/*********************************************************
 * TListItemType
 *
 * @description
 * Kind of a list entry: item, subheader or divider.
 ********************************************************/
export type TListItemType = `${LIST_ITEM_TYPE}`

/*********************************************************
 * TListItemRole
 *
 * @description
 * ARIA role of a list item: listitem, option or menuitem.
 ********************************************************/
export type TListItemRole = `${LIST_ITEM_ROLE}`

/*********************************************************
 * TListItemSlot
 *
 * @description
 * State of a list item passed to its slots, with a `select` function.
 ********************************************************/
export type TListItemSlot = {
    isActive: boolean
    isSelected: boolean
    isIndeterminate: boolean
    select: (value: boolean) => void
}

/*********************************************************
 * TOrigamListItem
 *
 * @description
 * Instance type of `<OrigamListItem>`, for typing a template ref.
 ********************************************************/
export type TOrigamListItem = InstanceType<typeof OrigamListItem>
