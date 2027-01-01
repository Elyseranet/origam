import type { ComputedRef } from 'vue'

import type { TStateName } from '../../types/Commons/state-flag.type'
import type { IStateEffectConfig } from './state-effect.interface'

/*********************************************************
 * IStateFlagOptions
 *
 * @description
 * Options of `useStateFlag`: which state it tracks (`state`), which prop it reads
 * (`source`) and the component name used in the emitted class (`name`).
 ********************************************************/
export interface IStateFlagOptions<S extends TStateName> {
    /*********************************************************
     * state
     *
     * @description
     * State tracked: it sets the class suffix and the default `source` prop.
     ********************************************************/
    state: S
    /*********************************************************
     * source
     *
     * @description
     * Prop read on the component. Defaults to `state`.
     ********************************************************/
    source?: string
    /*********************************************************
     * name
     *
     * @description
     * Component name used in the emitted class. Defaults to the current component.
     ********************************************************/
    name?: string
}

/*********************************************************
 * IStateFlagReturn
 *
 * @description
 * What `useStateFlag` returns, with the same shape for `hover`, `active` and `focus`.
 ********************************************************/
export interface IStateFlagReturn {
    /*********************************************************
     * isOn
     *
     * @description
     * Whether the state is engaged, by the pointer, a toggle or a forced value.
     ********************************************************/
    isOn: ComputedRef<boolean>
    /*********************************************************
     * config
     *
     * @description
     * The state effect object, when the prop was given as an object.
     ********************************************************/
    config: ComputedRef<IStateEffectConfig | undefined>
    /*********************************************************
     * classes
     *
     * @description
     * Classes to apply on the component while the state is engaged.
     ********************************************************/
    classes: ComputedRef<string[]>
    /*********************************************************
     * set
     *
     * @description
     * Engages the state and emits the `v-model` update.
     ********************************************************/
    set: () => void
    /*********************************************************
     * unset
     *
     * @description
     * Disengages the state and emits the `v-model` update.
     ********************************************************/
    unset: () => void
    /*********************************************************
     * toggle
     *
     * @description
     * Flips the state. With `true` or `false`, forces the internal value without
     * emitting a `v-model` update.
     ********************************************************/
    toggle: (force?: boolean | null) => void
}
