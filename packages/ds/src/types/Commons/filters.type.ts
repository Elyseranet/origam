import { FILTERS_MODE } from '../../enums/Commons/filters.enum'

import type { IInternalItem } from '../../interfaces/List/list-children.interface'

/*********************************************************
 * TFilterMatch
 *
 * @description
 * Result of a filter: no match (`false` or `-1`), a boolean, a match position,
 * or one or several `[start, end]` ranges.
 ********************************************************/
export type TFilterMatch = boolean | number | [number, number] | [number, number][]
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
export type TFilterKeys = string | string[]
/*********************************************************
 * TFilterMode
 *
 * @description
 * How several keys are combined to keep an item: some, every, union or
 * intersection.
 ********************************************************/
export type TFilterMode = `${FILTERS_MODE}`
