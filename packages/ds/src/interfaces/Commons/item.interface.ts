import type { TSelectItemKey } from '../../types/Commons/commons.type'

import { deepEqual } from '../../utils/Commons/commons.util'

/*********************************************************
 * IItemProps
 *
 * @description
 * Data-source mixin shared by every component that turns a raw array
 * into selectable rows: `<OrigamList>`, `<OrigamSelect>`, and
 * `<OrigamMenu>` all `extends IItemProps` (List and Select via their
 * own props interface, Menu by consuming it directly in
 * `OrigamMenu.vue`). Genuinely transverse — issue #364 relocated it
 * here from `interfaces/List/list.interface.ts`, where it used to sit
 * despite List being only one of its three consumers.
 *
 * @description
 * Not to be confused with `IItemGroupItemProps` (`interfaces/ItemGroup/
 * item-group.interface.ts`) — that one types `<OrigamItem>`'s own
 * props and has no relationship to this data-normalisation surface
 * beyond the coincidental "Item" in both names.
 ********************************************************/
export interface IItemProps {
    /*********************************************************
     * items
     *
     * @description
     * Entries to render, as strings or objects.
     ********************************************************/
    items?: Array<any>
    /*********************************************************
     * itemTitle
     *
     * @description
     * Property of an item used as its title: a key (dot notation allowed), a key path
     * or a function.
     ********************************************************/
    itemTitle?: TSelectItemKey
    /*********************************************************
     * itemValue
     *
     * @description
     * Property of an item used as its value. Falls back to the title.
     ********************************************************/
    itemValue?: TSelectItemKey
    /*********************************************************
     * itemChildren
     *
     * @description
     * Property of an item that holds its child items.
     ********************************************************/
    itemChildren?: TSelectItemKey
    /*********************************************************
     * itemProps
     *
     * @description
     * Property of an item holding extra props for its row, or `true` to pass the whole
     * item as props.
     ********************************************************/
    itemProps?: TSelectItemKey
    /*********************************************************
     * returnObject
     *
     * @description
     * Puts the whole item in the model instead of its value.
     ********************************************************/
    returnObject?: boolean
    /*********************************************************
     * valueComparator
     *
     * @description
     * Function that tells whether two values are the same. Defaults to a deep
     * comparison.
     ********************************************************/
    valueComparator?: typeof deepEqual
}
