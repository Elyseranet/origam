export enum INFINITE_SCROLL_SIDE {
    /*********************************************************
     * START
     *
     * @description
     * Trigger at the beginning of the scroll list.
     ********************************************************/
    START = 'start',
    /*********************************************************
     * END
     *
     * @description
     * Trigger at the end of the scroll list.
     ********************************************************/
    END = 'end',
    /*********************************************************
     * BOTH
     *
     * @description
     * Trigger at both the start and end of the scroll list.
     ********************************************************/
    BOTH = 'both'
}

export enum INFINITE_SCROLL_MODE {
    /*********************************************************
     * INTERSECT
     *
     * @description
     * Load more items automatically when the sentinel enters the viewport.
     ********************************************************/
    INTERSECT = 'intersect',
    /*********************************************************
     * MANUAL
     *
     * @description
     * Load more items only when the user clicks the load-more button.
     ********************************************************/
    MANUAL = 'manual'
}

export enum INFINITE_SCROLL_STATUS {
    /*********************************************************
     * OK
     *
     * @description
     * Data was loaded successfully; more items may be available.
     ********************************************************/
    OK = 'ok',
    /*********************************************************
     * EMPTY
     *
     * @description
     * No more items to load.
     ********************************************************/
    EMPTY = 'empty',
    /*********************************************************
     * LOADING
     *
     * @description
     * A fetch is currently in progress.
     ********************************************************/
    LOADING = 'loading',
    /*********************************************************
     * ERROR
     *
     * @description
     * The last fetch failed.
     ********************************************************/
    ERROR = 'error'
}
