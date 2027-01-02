export enum SELECT_STRATEGY {
    /** Only one leaf node can be selected at a time; parent nodes are not selectable. */
    SINGLE_LEAF = 'single-leaf',
    /** Any number of leaf nodes can be selected; parent nodes are not selectable. */
    LEAF = 'leaf',
    /** Each node is selected independently — selecting a parent does not affect its children. */
    INDEPENDENT = 'independent',
    /** Only one node can be selected at a time, regardless of type (leaf or branch). */
    SINGLE_INDEPENDENT = 'single-independent',
    /**
     * Classic cascading selection — selecting a parent automatically selects or deselects all its
     * children.
     */
    CLASSIC = 'classic'
}

export enum OPEN_STRATEGY {
    /** Only one node can be open at a time — opening a new one closes the previous. */
    SINGLE = 'single',
    /** Any number of nodes can be open simultaneously. */
    MULTIPLE = 'multiple',
    /** List mode — nodes open as a flat sequential list. */
    LIST = 'list'
}

export enum SELECTED {
    /** The item is fully selected. */
    ON = 'on',
    /** The item is not selected. */
    OFF = 'off',
    /** The item is in a mixed/partial selection state — typically used for parent nodes in tree views. */
    INDETERMINATE = 'indeterminate'
}
