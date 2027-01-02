import { SELECTED } from '../../enums/Commons/nested.enum'

import type { TStrategySelect } from '../../types/Commons/nested.type'
import { toRaw } from 'vue'

/**
 * Independent select strategy.
 *
 * @param mandatory …
 * @returns …
 */
export function independentSelectStrategy (mandatory?: boolean): TStrategySelect {
    const strategy: TStrategySelect = {
        select: ({id, value, selected}) => {
            id = toRaw(id)

            /*********************************************************
             * Mandatory
             *
             * @description
             * The last selected item cannot be deselected.
             ********************************************************/
            if (mandatory && !value) {
                const on = Array.from(selected.entries()).reduce((arr, [key, value]) => value === SELECTED.ON ? [...arr, key] : arr, [] as Array<unknown>)
                if (on.length === 1 && on[0] === id) return selected
            }

            selected.set(id, value ? SELECTED.ON : SELECTED.OFF)

            return selected
        },
        in: (v, children, parents) => {
            let map = new Map()

            for (const id of (v || [])) {
                map = strategy.select({
                    id,
                    value: true,
                    selected: new Map(map),
                    children,
                    parents
                })
            }

            return map
        },
        out: v => {
            const arr = []

            for (const [key, value] of v.entries()) {
                if (value === SELECTED.ON) arr.push(key)
            }

            return arr
        }
    }

    return strategy
}

/**
 * Independent single select strategy.
 *
 * @param mandatory …
 * @returns …
 */
export function independentSingleSelectStrategy (mandatory?: boolean): TStrategySelect {
    const parentStrategy = independentSelectStrategy(mandatory)

    const strategy: TStrategySelect = {
        select: ({selected, id, ...rest}) => {
            id = toRaw(id)
            const singleSelected = selected.has(id) ? new Map([[id, selected.get(id)!]]) : new Map()
            return parentStrategy.select({...rest, id, selected: singleSelected})
        },
        in: (v, children, parents) => {
            let map = new Map()

            if (v?.length) {
                map = parentStrategy.in(v.slice(0, 1), children, parents)
            }

            return map
        },
        out: (v, children, parents) => {
            return parentStrategy.out(v, children, parents)
        }
    }

    return strategy
}

/**
 * Leaf select strategy.
 *
 * @param mandatory …
 * @returns …
 */
export function leafSelectStrategy (mandatory?: boolean): TStrategySelect {
    const parentStrategy = independentSelectStrategy(mandatory)

    const strategy: TStrategySelect = {
        select: ({id, selected, children, ...rest}) => {
            id = toRaw(id)
            if (children.has(id)) return selected

            return parentStrategy.select({id, selected, children, ...rest})
        },
        in: parentStrategy.in,
        out: parentStrategy.out
    }

    return strategy
}

/**
 * Leaf single select strategy.
 *
 * @param mandatory …
 * @returns …
 */
export function leafSingleSelectStrategy (mandatory?: boolean): TStrategySelect {
    const parentStrategy = independentSingleSelectStrategy(mandatory)

    const strategy: TStrategySelect = {
        select: ({id, selected, children, ...rest}) => {
            id = toRaw(id)
            if (children.has(id)) return selected

            return parentStrategy.select({id, selected, children, ...rest})
        },
        in: parentStrategy.in,
        out: parentStrategy.out
    }

    return strategy
}

/**
 * Classic select strategy.
 *
 * @param mandatory …
 * @returns …
 */
export function classicSelectStrategy (mandatory?: boolean): TStrategySelect {
    const strategy: TStrategySelect = {
        select: ({id, value, selected, children, parents}) => {
            id = toRaw(id)
            const original = new Map(selected)

            const items = [id]

            while (items.length) {
                const item = items.shift()!

                selected.set(item, value ? SELECTED.ON : SELECTED.OFF)

                if (children.has(item)) {
                    items.push(...children.get(item)!)
                }
            }

            let parent = parents.get(id)

            while (parent) {
                const childrenIds = children.get(parent)!
                const everySelected = childrenIds.every(cid => selected.get(cid) === SELECTED.ON)
                const noneSelected = childrenIds.every(cid => !selected.has(cid) || selected.get(cid) === SELECTED.OFF)

                let parentState = SELECTED.INDETERMINATE
                if (everySelected) parentState = SELECTED.ON
                else if (noneSelected) parentState = SELECTED.OFF

                selected.set(parent, parentState)

                parent = parents.get(parent)
            }

            /*********************************************************
             * Mandatory
             *
             * @description
             * The last selected item cannot be deselected.
             ********************************************************/
            if (mandatory && !value) {
                const on = Array.from(selected.entries()).reduce((arr, [key, value]) => value === SELECTED.ON ? [...arr, key] : arr, [] as Array<unknown>)
                if (on.length === 0) return original
            }

            return selected
        },
        in: (v, children, parents) => {
            let map = new Map()

            for (const id of (v || [])) {
                map = strategy.select({
                    id,
                    value: true,
                    selected: new Map(map),
                    children,
                    parents
                })
            }

            return map
        },
        out: (v, children) => {
            const arr = []

            for (const [key, value] of v.entries()) {
                if (value === SELECTED.ON && !children.has(key)) arr.push(key)
            }

            return arr
        }
    }

    return strategy
}
