export enum SELECT_STRATEGY {
    /*********************************************************
     * SINGLE_LEAF
     *
     * @description
     * Only one leaf node can be selected at a time; parent nodes are not selectable.
     ********************************************************/
    SINGLE_LEAF = 'single-leaf',
    /*********************************************************
     * LEAF
     *
     * @description
     * Any number of leaf nodes can be selected; parent nodes are not selectable.
     ********************************************************/
    LEAF = 'leaf',
    /*********************************************************
     * INDEPENDENT
     *
     * @description
     * Each node is selected independently — selecting a parent does not affect its children.
     ********************************************************/
    INDEPENDENT = 'independent',
    /*********************************************************
     * SINGLE_INDEPENDENT
     *
     * @description
     * Only one node can be selected at a time, regardless of type (leaf or branch).
     ********************************************************/
    SINGLE_INDEPENDENT = 'single-independent',
    /*********************************************************
     * CLASSIC
     *
     * @description
     * Classic cascading selection — selecting a parent automatically selects or deselects all its
     * children.
     ********************************************************/
    CLASSIC = 'classic'
}

export enum OPEN_STRATEGY {
    /*********************************************************
     * SINGLE
     *
     * @description
     * Only one node can be open at a time — opening a new one closes the previous.
     ********************************************************/
    SINGLE = 'single',
    /*********************************************************
     * MULTIPLE
     *
     * @description
     * Any number of nodes can be open simultaneously.
     ********************************************************/
    MULTIPLE = 'multiple',
    /*********************************************************
     * LIST
     *
     * @description
     * List mode — nodes open as a flat sequential list.
     ********************************************************/
    LIST = 'list'
}

export enum SELECTED {
    /*********************************************************
     * ON
     *
     * @description
     * The item is fully selected.
     ********************************************************/
    ON = 'on',
    /*********************************************************
     * OFF
     *
     * @description
     * The item is not selected.
     ********************************************************/
    OFF = 'off',
    /*********************************************************
     * INDETERMINATE
     *
     * @description
     * The item is in a mixed/partial selection state — typically used for parent nodes in tree views.
     ********************************************************/
    INDETERMINATE = 'indeterminate'
}
