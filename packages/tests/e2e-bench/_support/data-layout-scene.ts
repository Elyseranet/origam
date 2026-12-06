import type { IPlaygroundInstance } from '../../../playground/src/interfaces/Scene/playground-instance.interface'

/*********************************************************
 * Compact scene builder for the data-display / layout specs (#1727 L5)
 *
 * @description
 * A Histoire Variant template is a tree of elements. `n('html:div', props, [children])`
 * writes the same tree as a scene node: a string `content` is the default slot
 * text, an array is the default slot's children, `{ slot: [...] }` fills named
 * slots. Ids are generated (`n1`, `n2`, …) — a spec that needs a stable one
 * passes `{ id }` in `extra`.
 ********************************************************/
let counter = 0

type TContent = string | IPlaygroundInstance[] | Record<string, IPlaygroundInstance[]>

export function n (componentName: string, props: IPlaygroundInstance['props'] = {}, content?: TContent, extra: Partial<IPlaygroundInstance> = {}): IPlaygroundInstance {
    const node: IPlaygroundInstance = { id: extra.id ?? `n${++counter}`, componentName, props }
    if (typeof content === 'string') node.slotContent = content
    else if (Array.isArray(content)) node.children = { default: content }
    else if (content) node.children = content
    return { ...node, ...extra, id: node.id }
}

/** `html:<tag>` shorthand. */
export const h = (tag: string, props: IPlaygroundInstance['props'] = {}, content?: TContent, extra: Partial<IPlaygroundInstance> = {}) =>
    n(`html:${tag}`, props, content, extra)
