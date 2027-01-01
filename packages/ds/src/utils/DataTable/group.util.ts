import type { IDataTableGroup, IDataTableGroupableItem } from '../../interfaces/DataTable/group.interface'

import { getObjectValueByPath } from '../Commons/commons.util'

/**
 * Group items by property.
 *
 * @param items   …
 * @param groupBy …
 */
export function groupItemsByProperty<T extends IDataTableGroupableItem> (items: Array<T>, groupBy: string) {
    if (!items.length) return []

    const groups = new Map<any, Array<T>>()
    for (const item of items) {
        const value = getObjectValueByPath(item.raw, groupBy)

        if (!groups.has(value)) {
            groups.set(value, [])
        }
        groups.get(value)!.push(item)
    }

    return groups
}

/**
 * Group items.
 *
 * @param items   …
 * @param groupBy …
 * @param depth   …
 * @param prefix  …
 */
export function groupItems<T extends IDataTableGroupableItem> (items: Array<T>, groupBy: Array<string>, depth = 0, prefix = 'root') {
    if (!groupBy.length) return []

    const groupedItems = groupItemsByProperty(items, groupBy[0])
    const groups: Array<IDataTableGroup<T>> = []

    const rest = groupBy.slice(1)
    groupedItems.forEach((items, value) => {
        const key = groupBy[0]
        const id = `${prefix}_${key}_${value}`
        groups.push({
            depth,
            id,
            key,
            value,
            items: rest.length ? groupItems(items, rest, depth + 1, id) : items,
            type: 'group'
        })
    })

    return groups
}

/*********************************************************
 * isDataTableGroup
 *
 * @description
 * Whether an entry of a grouped list is a group rather than an item.
 *
 * @param item Entry of a grouped list.
 * @returns `true` for a group.
 ********************************************************/
export function isDataTableGroup<T = any> (item: unknown): item is IDataTableGroup<T> {
    return typeof item === 'object' && item !== null && (item as { type?: unknown }).type === 'group'
}

/**
 * Flatten items.
 *
 * @param items  …
 * @param opened …
 * @returns …
 */
export function flattenItems<T extends IDataTableGroupableItem> (items: Array<(T | IDataTableGroup<T>)>, opened: Set<string>): Array<(T | IDataTableGroup<T>)> {
    const flatItems: Array<(T | IDataTableGroup<T>)> = []

    for (const item of items) {
        if (isDataTableGroup<T>(item)) {
            if (item.value != null) {
                flatItems.push(item)
            }

            if (opened.has(item.id) || item.value == null) {
                flatItems.push(...flattenItems(item.items, opened))
            }
        } else {
            flatItems.push(item)
        }
    }

    return flatItems
}
