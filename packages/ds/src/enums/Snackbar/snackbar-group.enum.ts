/*********************************************************
 * SNACKBAR_GROUP_DIRECTION
 *
 * @description
 * Stacking direction of `<OrigamSnackbarGroup>`: top-down or bottom-up.
 ********************************************************/
export enum SNACKBAR_GROUP_DIRECTION {
    /*********************************************************
     * TOP_DOWN
     *
     * @description
     * Stacks from top to bottom.
     ********************************************************/
    TOP_DOWN = 'top-down',
    /*********************************************************
     * BOTTOM_UP
     *
     * @description
     * Stacks from bottom to top.
     ********************************************************/
    BOTTOM_UP = 'bottom-up'
}

/*********************************************************
 * SNACKBAR_GROUP_LOCATION
 *
 * @description
 * Screen positions where `<OrigamSnackbarGroup>` can be anchored.
 ********************************************************/
export enum SNACKBAR_GROUP_LOCATION {
    /*********************************************************
     * TOP_LEFT
     *
     * @description
     * Top left corner.
     ********************************************************/
    TOP_LEFT = 'top-left',
    /*********************************************************
     * TOP_RIGHT
     *
     * @description
     * Top right corner.
     ********************************************************/
    TOP_RIGHT = 'top-right',
    /*********************************************************
     * TOP_CENTER
     *
     * @description
     * Top edge, centred.
     ********************************************************/
    TOP_CENTER = 'top-center',
    /*********************************************************
     * BOTTOM_LEFT
     *
     * @description
     * Bottom left corner.
     ********************************************************/
    BOTTOM_LEFT = 'bottom-left',
    /*********************************************************
     * BOTTOM_RIGHT
     *
     * @description
     * Bottom right corner.
     ********************************************************/
    BOTTOM_RIGHT = 'bottom-right',
    /*********************************************************
     * BOTTOM_CENTER
     *
     * @description
     * Bottom edge, centred.
     ********************************************************/
    BOTTOM_CENTER = 'bottom-center',
    /*********************************************************
     * TOP
     *
     * @description
     * Top edge.
     ********************************************************/
    TOP = 'top',
    /*********************************************************
     * BOTTOM
     *
     * @description
     * Bottom edge.
     ********************************************************/
    BOTTOM = 'bottom'
}
