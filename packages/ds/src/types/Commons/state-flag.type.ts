/*********************************************************
 * TStateName
 *
 * @description
 * State handled by `useStateFlag`: hover, active or focus.
 *
 * The set is closed on purpose: any other string is a compile error
 * (TS2322) rather than silently ignored.
 *
 * @remarks
 * Do not generate `IHoverProps` / `IActiveProps` from a mapped type:
 * `@vue/compiler-sfc` cannot resolve one reached through `extends`, although
 * `vue-tsc` accepts it.
 ********************************************************/
export type TStateName =
    /*********************************************************
     * 'hover'
     *
     * @description
     * Hover state.
     ********************************************************/
    'hover' |
    /*********************************************************
     * 'active'
     *
     * @description
     * Active state.
     ********************************************************/
    'active' |
    /*********************************************************
     * 'focus'
     *
     * @description
     * Focus state.
     ********************************************************/
    'focus'
