import type {
    TOpenStrategy,
    TOpenStrategyFns,
    TSelectStrategy,
    TSelectStrategyFn
} from '../../types/Commons/nested.type'

export interface INestedProps {
    /*********************************************************
     * selectStrategy
     *
     * @description
     * How selecting an entry affects its parents and children: `classic` (default),
     * `leaf`, `single-leaf`, `independent`, `single-independent`, or a custom
     * strategy.
     ********************************************************/
    selectStrategy?: TSelectStrategy | TSelectStrategyFn
    /*********************************************************
     * openStrategy
     *
     * @description
     * How many groups can stay open: `multiple` (default), `single`, `list`, or a
     * custom strategy.
     ********************************************************/
    openStrategy?: TOpenStrategy | TOpenStrategyFns
    /*********************************************************
     * selected
     *
     * @description
     * Selected values (`v-model:selected`).
     ********************************************************/
    selected?: Array<unknown>
    /*********************************************************
     * opened
     *
     * @description
     * Values of the open groups (`v-model:opened`).
     ********************************************************/
    opened?: Array<unknown>
    /*********************************************************
     * mandatory
     *
     * @description
     * Keeps at least one entry selected.
     ********************************************************/
    mandatory?: boolean
}
