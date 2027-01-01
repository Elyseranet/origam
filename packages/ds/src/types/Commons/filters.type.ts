import { FILTERS_MODE } from '../../enums/Commons/filters.enum'

import type { IInternalItem } from '../../interfaces/List/list-children.interface'

/*********************************************************
 * TFilterMatch
 *
 * @description
 * Result of a filter: no match (`false` or `-1`), a boolean, a match position,
 * or one or several `[start, end]` ranges.
 ********************************************************/
export type TFilterMatch =
    /*********************************************************
     * boolean
     *
     * @description
     * Whether the item matches.
     ********************************************************/
    boolean |
    /*********************************************************
     * number
     *
     * @description
     * Position of the match, or -1 for none.
     ********************************************************/
    number |
    /*********************************************************
     * [number, number]
     *
     * @description
     * Start and end of the matched range.
     ********************************************************/
    [number, number] |
    /*********************************************************
     * [number, number][]
     *
     * @description
     * Several matched ranges.
     ********************************************************/
    [number, number][]
/*********************************************************
 * TFilterFunction
 *
 * @description
 * Custom filter: receives the value, the query and the item, returns the match
 * result.
 ********************************************************/
export type TFilterFunction = (value: string, query: string, item?: IInternalItem) => TFilterMatch
/*********************************************************
 * TFilterKeyFunctions
 *
 * @description
 * Custom filter function for each item key.
 ********************************************************/
export type TFilterKeyFunctions = Record<string, TFilterFunction>
/*********************************************************
 * TFilterKeys
 *
 * @description
 * Item key or keys the filter searches.
 ********************************************************/
export type TFilterKeys =
    /*********************************************************
     * string
     *
     * @description
     * One item key to search.
     ********************************************************/
    string |
    /*********************************************************
     * string[]
     *
     * @description
     * Several item keys to search.
     ********************************************************/
    string[]
/*********************************************************
 * TFilterMode
 *
 * @description
 * How several keys are combined to keep an item: some, every, union or
 * intersection.
 ********************************************************/
export type TFilterMode = `${FILTERS_MODE}`
