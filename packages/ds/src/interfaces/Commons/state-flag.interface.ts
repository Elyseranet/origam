import type { ComputedRef } from 'vue'

import type { TStateName } from '../../types/Commons/state-flag.type'
import type { IStateEffectConfig } from './state-effect.interface'

/*********************************************************
 * IStateFlagOptions
 *
 * @description
 * Options of `useStateFlag`: which state it tracks (`state`), which prop it reads
 * (`source`) and the component name used in the emitted class (`name`).
 *
 * @remarks
 * `props` stays a positional argument of `useStateFlag`; options are named
 * so two strings cannot swap meaning at a call site. `state` is a closed
 * union (`TStateName`), which makes such a mistake a TS2322.
 ********************************************************/
export interface IStateFlagOptions<S extends TStateName> {
    /** State tracked: it sets the class suffix and the default `source` prop. */
    state: S
    /**
     * Prop read on the component. Defaults to `state`.
     *
     * @remarks
     * The `focus` axis passes `focused`; Alert, BottomNav and Badge pass
     * `modelValue`.
     */
    source?: string
    /** Component name used in the emitted class. Defaults to the current component. */
    name?: string
}

/*********************************************************
 * IStateFlagReturn
 *
 * @description
 * What `useStateFlag` returns, with the same shape for `hover`, `active` and `focus`.
 ********************************************************/
export interface IStateFlagReturn {
    /** Whether the state is engaged, by the pointer, a toggle or a forced value. */
    isOn: ComputedRef<boolean>
    /** The state effect object, when the prop was given as an object. */
    config: ComputedRef<IStateEffectConfig | undefined>
    /** Classes to apply on the component while the state is engaged. */
    classes: ComputedRef<string[]>
    /**
     * Engages the state. Emits the `v-model` update, except when the prop is an object of
     * overrides.
     *
     * @remarks
     * Writes through the `v-model` for a boolean or undefined prop, so a
     * plain `v-model:hover` / `v-model:active` keeps emitting.
     */
    set: () => void
    /**
     * Disengages the state. Emits the `v-model` update, except when the prop is an object of
     * overrides.
     */
    unset: () => void
    /**
     * Flips the state. With `true` or `false`, forces the internal value without
     * emitting a `v-model` update.
     *
     * @remarks
     * Without argument: a `v-model` write for a boolean or undefined prop,
     * an internal flip for a config object.
     */
    toggle: (force?: boolean | null) => void
}
