/**
 * Selection mode for `<OrigamTreeview>` — `NONE` disables selection
 * entirely, `SINGLE` allows one selected node at a time, `MULTIPLE`
 * allows any number (drives `aria-multiselectable`).
 */
export enum TREEVIEW_SELECT_MODE {
    /*********************************************************
     * SINGLE
     *
     * @description
     * One selected node at a time.
     ********************************************************/
    SINGLE = 'single',
    /*********************************************************
     * MULTIPLE
     *
     * @description
     * Any number of selected nodes.
     ********************************************************/
    MULTIPLE = 'multiple',
    /*********************************************************
     * NONE
     *
     * @description
     * No selection.
     ********************************************************/
    NONE = 'none'
}

/**
 * Which nodes are eligible for selection. `LEAF` restricts selection
 * to nodes without children; `ALL` allows branch nodes too.
 */
export enum TREEVIEW_SELECTABLE_NODES {
    /*********************************************************
     * LEAF
     *
     * @description
     * Only nodes without children can be selected.
     ********************************************************/
    LEAF = 'leaf',
    /*********************************************************
     * ALL
     *
     * @description
     * Branch nodes can be selected too.
     ********************************************************/
    ALL = 'all'
}
