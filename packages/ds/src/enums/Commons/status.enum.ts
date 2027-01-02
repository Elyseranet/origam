export enum STATUS {
    /** Positive outcome — maps to the success intent colour. */
    SUCCESS = 'success',
    /** Neutral informational message — maps to the info intent colour. */
    INFO = 'info',
    /** Caution state — maps to the warning intent colour. */
    WARNING = 'warning',
    /** Failure or danger state — maps to the danger intent colour. */
    ERROR = 'error'
}

export enum STATUS_POSITION {
    /** Status icon placed before the content (default). */
    PREPEND = 'prepend',
    /** Status icon placed after the content. */
    APPEND = 'append',
    /** Status icon replaces the main slot icon entirely. */
    REPLACE = 'replace',
    /** Status icon appears both before and after the content. */
    BOTH = 'both'
}
