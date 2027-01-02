/*********************************************************
 * TActivatorTarget
 *
 * @description
 * Element an overlay is attached to; coordinates `[x, y]` are also accepted
 * when the generic type is an array.
 * @value T extends any[] ? [x: number, y: number] : never :: A point on screen as `[x, y]`, when the type parameter is an array.
 ********************************************************/
export type TActivatorTarget<T> =
    /*********************************************************
     * HTMLElement
     *
     * @description
     * The element the overlay is attached to.
     ********************************************************/
    HTMLElement | undefined | (T extends any[] ? [x: number, y: number] : never)
