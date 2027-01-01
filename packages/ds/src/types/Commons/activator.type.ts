/*********************************************************
 * TActivatorTarget
 *
 * @description
 * Element an overlay is attached to; coordinates `[x, y]` are also accepted
 * when the generic type is an array.
 ********************************************************/
export type TActivatorTarget<T> = HTMLElement | undefined | (T extends any[] ? [x: number, y: number] : never)
