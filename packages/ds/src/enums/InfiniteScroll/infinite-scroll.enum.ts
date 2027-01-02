export enum INFINITE_SCROLL_SIDE {
    /** Trigger at the beginning of the scroll list. */
    START = 'start',
    /** Trigger at the end of the scroll list. */
    END = 'end',
    /** Trigger at both the start and end of the scroll list. */
    BOTH = 'both'
}

export enum INFINITE_SCROLL_MODE {
    /** Load more items automatically when the sentinel enters the viewport. */
    INTERSECT = 'intersect',
    /** Load more items only when the user clicks the load-more button. */
    MANUAL = 'manual'
}

export enum INFINITE_SCROLL_STATUS {
    /** Data was loaded successfully; more items may be available. */
    OK = 'ok',
    /** No more items to load. */
    EMPTY = 'empty',
    /** A fetch is currently in progress. */
    LOADING = 'loading',
    /** The last fetch failed. */
    ERROR = 'error'
}
