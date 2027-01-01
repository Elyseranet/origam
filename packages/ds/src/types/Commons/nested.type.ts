import { OPEN_STRATEGY, SELECT_STRATEGY, SELECTED } from '../../enums/Commons/nested.enum'

import { Ref } from 'vue'

/*********************************************************
 * TSelectStrategy
 *
 * @description
 * Built-in selection behaviour of nested items: single-leaf, leaf,
 * independent, single-independent or classic.
 ********************************************************/
export type TSelectStrategy = `${SELECT_STRATEGY}`

/*********************************************************
 * TSelectStrategyFn
 *
 * @description
 * Custom selection behaviour: returns the new selection state of the nested
 * items.
 ********************************************************/
export type TSelectStrategyFn = (data: {
    id: unknown
    value: boolean
    selected: Map<unknown, `${SELECTED}`>
    children: Map<unknown, Array<unknown>>
    parents: Map<unknown, unknown>
    event?: Event
}) => Map<unknown, `${SELECTED}`>

/*********************************************************
 * TOpenStrategy
 *
 * @description
 * Built-in opening behaviour of nested groups: single, multiple or list.
 ********************************************************/
export type TOpenStrategy = `${OPEN_STRATEGY}`

/*********************************************************
 * TOpenStrategyFns
 *
 * @description
 * Custom opening behaviour: the functions applied when a group is opened and
 * when an item is selected.
 ********************************************************/
export type TOpenStrategyFns = {
    open: TOpenStrategyFn
    select: TOpenSelectStrategyFn
}

/*********************************************************
 * TOpenStrategyFn
 *
 * @description
 * Returns the opened groups after one is opened or closed.
 ********************************************************/
export type TOpenStrategyFn = (data: {
    id: unknown
    value: boolean
    opened: Set<unknown>
    children: Map<unknown, Array<unknown>>
    parents: Map<unknown, unknown>
    event?: Event
}) => Set<unknown>

/*********************************************************
 * TOpenSelectStrategyFn
 *
 * @description
 * Returns the opened groups after an item is selected, or `null`.
 ********************************************************/
export type TOpenSelectStrategyFn = (data: {
    id: unknown
    value: boolean
    opened: Set<unknown>
    selected: Map<unknown, `${SELECTED}`>
    children: Map<unknown, Array<unknown>>
    parents: Map<unknown, unknown>
    event?: Event
}) => Set<unknown> | null

/*********************************************************
 * TStrategySelect
 *
 * @description
 * A selection strategy: the select function and the conversions from and to
 * the `selected` value.
 ********************************************************/
export type TStrategySelect = {
    select: TSelectStrategyFn
    in: TSelectStrategyTransformInFn
    out: TSelectStrategyTransformOutFn
}

/*********************************************************
 * TSelectStrategyTransformInFn
 *
 * @description
 * Converts the `selected` value into the internal selection state.
 ********************************************************/
export type TSelectStrategyTransformInFn = (
    v: Readonly<Array<unknown> | undefined>,
    children: Map<unknown, Array<unknown>>,
    parents: Map<unknown, unknown>
) => Map<unknown, `${SELECTED}`>

/*********************************************************
 * TSelectStrategyTransformOutFn
 *
 * @description
 * Converts the internal selection state back into the `selected` value.
 ********************************************************/
export type TSelectStrategyTransformOutFn = (
    v: Map<unknown, `${SELECTED}`>,
    children: Map<unknown, Array<unknown>>,
    parents: Map<unknown, unknown>
) => Array<unknown>

/*********************************************************
 * TStrategyOpen
 *
 * @description
 * An opening strategy: what happens on open and on select.
 ********************************************************/
export type TStrategyOpen = {
    open: TOpenStrategyFn
    select: TOpenSelectStrategyFn
}

/*********************************************************
 * TNestedProvide
 *
 * @description
 * Context a nested list shares with its items: selection and opening state and
 * actions.
 ********************************************************/
export type TNestedProvide = {
    id: Ref<unknown>
    isGroupActivator?: boolean
    root: {
        children: Ref<Map<unknown, Array<unknown>>>
        parents: Ref<Map<unknown, unknown>>
        opened: Ref<Set<unknown>>
        selected: Ref<Map<unknown, `${SELECTED}`>>
        selectedValues: Ref<Array<unknown>>
        register: (id: unknown, parentId: unknown, isGroup?: boolean) => void
        unregister: (id: unknown) => void
        open: (id: unknown, value: boolean, event?: Event) => void
        select: (id: unknown, value: boolean, event?: Event) => void
        openOnSelect: (id: unknown, value: boolean, event?: Event) => void
    }
}
