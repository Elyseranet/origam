/*********************************************************
 * UNSEEDED
 *
 * @description
 * Marks an uncontrolled `v-model` value that has never been set,
 * since `undefined` and `null` are valid values.
 ********************************************************/
export const UNSEEDED = Symbol('origam:vmodel:unseeded')
