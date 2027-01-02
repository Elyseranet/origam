import type {
    TFilterFunction,
    TFilterKeyFunctions,
    TFilterKeys,
    TFilterMode
} from '../../types/Commons/filters.type'

export interface IFiltersProps {
    /** Replaces the default matching function, a case-insensitive substring search. */
    customFilter?: TFilterFunction
    /**
     * Matching functions for given item keys, used instead of the main filter on those
     * keys.
     */
    customKeyFilter?: TFilterKeyFunctions
    /** Item keys the search looks into. Defaults to every key of the item. */
    filterKeys?: TFilterKeys
    /**
     * How key matches decide that an item is kept: `'some'` (any key), `'every'` (all
     * keys), `'union'` (all custom key filters or any other key) or `'intersection'`
     * (all custom key filters and at least one other key).
     */
    filterMode?: TFilterMode
    /** Keeps every item, whatever the search text. */
    noFilter?: boolean,
}

/*********************************************************
 * IFilterItemsOptions
 *
 * @description
 * Options of `filterItems`, which matches a list of items against a search text.
 ********************************************************/
export interface IFilterItemsOptions {
    /** Matching functions for given item keys. */
    customKeyFilter?: TFilterKeyFunctions
    /**
     * Matching function for the keys without their own. Defaults to a case-insensitive
     * substring search.
     */
    default?: TFilterFunction
    /** Item keys to search. Defaults to every key. */
    filterKeys?: TFilterKeys
    /**
     * How key matches decide that an item is kept: `'some'`, `'every'`, `'union'` or
     * `'intersection'`.
     */
    filterMode?: TFilterMode
    /** Keeps every item without matching. */
    noFilter?: boolean
}
