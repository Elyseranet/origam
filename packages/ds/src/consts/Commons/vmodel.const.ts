/*********************************************************
 * UNSEEDED
 *
 * @description
 * Marks an uncontrolled `v-model` value that has never been set,
 * since `undefined` and `null` are valid values.
 *
 * @remarks
 * Mistaking one of them for "never set" would re-seed the ref from
 * the props on every read.
 ********************************************************/
export const UNSEEDED = Symbol('origam:vmodel:unseeded')
