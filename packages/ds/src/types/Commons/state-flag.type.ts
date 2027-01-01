/*********************************************************
 * TStateName
 *
 * @description
 * State handled by `useStateFlag`: hover, active or focus.
 *
 * @remarks
 * Do not generate `IHoverProps` / `IActiveProps` from a mapped type:
 * `@vue/compiler-sfc` cannot resolve one reached through `extends`, although
 * `vue-tsc` accepts it.
 ********************************************************/
export type TStateName = 'hover' | 'active' | 'focus'
