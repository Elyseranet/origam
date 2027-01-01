export enum SCROLL_STRATEGIES {
    /*********************************************************
     * NONE
     *
     * @description
     * No scroll strategy — overlay stays visible and scroll is unrestricted.
     ********************************************************/
    NONE = 'none',
    /*********************************************************
     * CLOSE
     *
     * @description
     * Overlay closes automatically when the user scrolls.
     ********************************************************/
    CLOSE = 'close',
    /*********************************************************
     * BLOCK
     *
     * @description
     * Body scroll is blocked while the overlay is open.
     ********************************************************/
    BLOCK = 'block',
    /*********************************************************
     * REPOSITION
     *
     * @description
     * Overlay repositions itself as the user scrolls to stay anchored to its target element.
     ********************************************************/
    REPOSITION = 'reposition'
}
