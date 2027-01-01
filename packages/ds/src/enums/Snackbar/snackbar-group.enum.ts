/*********************************************************
 * SNACKBAR_GROUP_DIRECTION
 *
 * @description
 * Stacking direction of `<OrigamSnackbarGroup>`: top-down or bottom-up.
 ********************************************************/
export enum SNACKBAR_GROUP_DIRECTION {
    /** Stacks from top to bottom. */
    TOP_DOWN = 'top-down',
    /** Stacks from bottom to top. */
    BOTTOM_UP = 'bottom-up'
}

/*********************************************************
 * SNACKBAR_GROUP_LOCATION
 *
 * @description
 * Screen positions where `<OrigamSnackbarGroup>` can be anchored.
 ********************************************************/
export enum SNACKBAR_GROUP_LOCATION {
    /** Top left corner. */
    TOP_LEFT = 'top-left',
    /** Top right corner. */
    TOP_RIGHT = 'top-right',
    /** Top edge, centred. */
    TOP_CENTER = 'top-center',
    /** Bottom left corner. */
    BOTTOM_LEFT = 'bottom-left',
    /** Bottom right corner. */
    BOTTOM_RIGHT = 'bottom-right',
    /** Bottom edge, centred. */
    BOTTOM_CENTER = 'bottom-center',
    /** Top edge. */
    TOP = 'top',
    /** Bottom edge. */
    BOTTOM = 'bottom'
}
