export enum FILTERS_MODE {
    /*********************************************************
     * SOME
     *
     * @description
     * An item passes if it satisfies at least one active filter.
     ********************************************************/
    SOME = 'some',
    /*********************************************************
     * EVERY
     *
     * @description
     * An item passes only if it satisfies every active filter.
     ********************************************************/
    EVERY = 'every',
    /*********************************************************
     * UNION
     *
     * @description
     * Returns the union of all per-filter result sets.
     ********************************************************/
    UNION = 'union',
    /*********************************************************
     * INTERSECTION
     *
     * @description
     * Returns only items present in every per-filter result set.
     ********************************************************/
    INTERSECTION = 'intersection'
}
