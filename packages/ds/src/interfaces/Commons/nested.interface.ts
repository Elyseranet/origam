import type {
    TOpenStrategy,
    TOpenStrategyFns,
    TSelectStrategy,
    TSelectStrategyFn
} from '../../types/Commons/nested.type'

export interface INestedProps {
    /**
     * How selecting an entry affects its parents and children: `classic` (default),
     * `leaf`, `single-leaf`, `independent`, `single-independent`, or a custom
     * strategy.
     */
    selectStrategy?: TSelectStrategy | TSelectStrategyFn
    /**
     * How many groups can stay open: `multiple` (default), `single`, `list`, or a
     * custom strategy.
     */
    openStrategy?: TOpenStrategy | TOpenStrategyFns
    /** Selected values (`v-model:selected`). */
    selected?: Array<unknown>
    /** Values of the open groups (`v-model:opened`). */
    opened?: Array<unknown>
    /** Keeps at least one entry selected. */
    mandatory?: boolean
}
