export enum STATUS {
    /*********************************************************
     * SUCCESS
     *
     * @description
     * Positive outcome — maps to the success intent colour.
     ********************************************************/
    SUCCESS = 'success',
    /*********************************************************
     * INFO
     *
     * @description
     * Neutral informational message — maps to the info intent colour.
     ********************************************************/
    INFO = 'info',
    /*********************************************************
     * WARNING
     *
     * @description
     * Caution state — maps to the warning intent colour.
     ********************************************************/
    WARNING = 'warning',
    /*********************************************************
     * ERROR
     *
     * @description
     * Failure or danger state — maps to the danger intent colour.
     ********************************************************/
    ERROR = 'error'
}

export enum STATUS_POSITION {
    /*********************************************************
     * PREPEND
     *
     * @description
     * Status icon placed before the content (default).
     ********************************************************/
    PREPEND = 'prepend',
    /*********************************************************
     * APPEND
     *
     * @description
     * Status icon placed after the content.
     ********************************************************/
    APPEND = 'append',
    /*********************************************************
     * REPLACE
     *
     * @description
     * Status icon replaces the main slot icon entirely.
     ********************************************************/
    REPLACE = 'replace',
    /*********************************************************
     * BOTH
     *
     * @description
     * Status icon appears both before and after the content.
     ********************************************************/
    BOTH = 'both'
}
