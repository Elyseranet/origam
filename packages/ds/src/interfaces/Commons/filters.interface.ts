import type {
    TFilterFunction,
    TFilterKeyFunctions,
    TFilterKeys,
    TFilterMode
} from '../../types/Commons/filters.type'

export interface IFiltersProps {
    /*********************************************************
     * customFilter
     *
     * @description
     * Replaces the default matching function, a case-insensitive substring search.
     ********************************************************/
    customFilter?: TFilterFunction
    /*********************************************************
     * customKeyFilter
     *
     * @description
     * Matching functions for given item keys, used instead of the main filter on those
     * keys.
     ********************************************************/
    customKeyFilter?: TFilterKeyFunctions
    /*********************************************************
     * filterKeys
     *
     * @description
     * Item keys the search looks into. Defaults to every key of the item.
     ********************************************************/
    filterKeys?: TFilterKeys
    /*********************************************************
     * filterMode
     *
     * @description
     * How key matches decide that an item is kept: `'some'` (any key), `'every'` (all
     * keys), `'union'` (all custom key filters or any other key) or `'intersection'`
     * (all custom key filters and at least one other key).
     ********************************************************/
    filterMode?: TFilterMode
    /*********************************************************
     * noFilter
     *
     * @description
     * Keeps every item, whatever the search text.
     ********************************************************/
    noFilter?: boolean,
}

/*********************************************************
 * IFilterItemsOptions
 *
 * @description
 * Options of `filterItems`, which matches a list of items against a search text.
 ********************************************************/
export interface IFilterItemsOptions {
    /*********************************************************
     * customKeyFilter
     *
     * @description
     * Matching functions for given item keys.
     ********************************************************/
    customKeyFilter?: TFilterKeyFunctions
    /*********************************************************
     * default
     *
     * @description
     * Matching function for the keys without their own. Defaults to a case-insensitive
     * substring search.
     ********************************************************/
    default?: TFilterFunction
    /*********************************************************
     * filterKeys
     *
     * @description
     * Item keys to search. Defaults to every key.
     ********************************************************/
    filterKeys?: TFilterKeys
    /*********************************************************
     * filterMode
     *
     * @description
     * How key matches decide that an item is kept: `'some'`, `'every'`, `'union'` or
     * `'intersection'`.
     ********************************************************/
    filterMode?: TFilterMode
    /*********************************************************
     * noFilter
     *
     * @description
     * Keeps every item without matching.
     ********************************************************/
    noFilter?: boolean
}
