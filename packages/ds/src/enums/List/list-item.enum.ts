export enum LIST_ITEM_TYPE {
    /*********************************************************
     * ITEM
     *
     * @description
     * A standard interactive or display list item.
     ********************************************************/
    ITEM = 'item',
    /*********************************************************
     * SUBHEADER
     *
     * @description
     * A non-interactive label that groups items beneath it.
     ********************************************************/
    SUBHEADER = 'subheader',
    /*********************************************************
     * DIVIDER
     *
     * @description
     * A visual separator between list sections.
     ********************************************************/
    DIVIDER = 'divider'
}

/*********************************************************
 * LIST_ITEM_ROLE
 *
 * @description
 * Row counterpart of `LIST_ROLE`: an `option` is only valid inside a
 * `listbox`, a `listitem` only inside a `list`. The row never picks its
 * own role — it reads the mode its list published through
 * `ORIGAM_LIST_KEY`.
 ********************************************************/
export enum LIST_ITEM_ROLE {
    /*********************************************************
     * LISTITEM
     *
     * @description
     * Row of a plain list.
     ********************************************************/
    LISTITEM = 'listitem',
    /*********************************************************
     * OPTION
     *
     * @description
     * Row of a listbox.
     ********************************************************/
    OPTION = 'option',
    /*********************************************************
     * MENUITEM
     *
     * @description
     * Row of a menu.
     ********************************************************/
    MENUITEM = 'menuitem'
}
