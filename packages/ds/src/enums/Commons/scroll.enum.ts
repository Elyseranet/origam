export enum SCROLL_STRATEGIES {
    /** No scroll strategy — overlay stays visible and scroll is unrestricted. */
    NONE = 'none',
    /** Overlay closes automatically when the user scrolls. */
    CLOSE = 'close',
    /** Body scroll is blocked while the overlay is open. */
    BLOCK = 'block',
    /** Overlay repositions itself as the user scrolls to stay anchored to its target element. */
    REPOSITION = 'reposition'
}
