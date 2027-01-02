export enum FILTERS_MODE {
    /** An item passes if it satisfies at least one active filter. */
    SOME = 'some',
    /** An item passes only if it satisfies every active filter. */
    EVERY = 'every',
    /** Returns the union of all per-filter result sets. */
    UNION = 'union',
    /** Returns only items present in every per-filter result set. */
    INTERSECTION = 'intersection'
}
