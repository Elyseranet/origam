import { ON_REGEX } from '../../consts/Commons/commons.const'
import { BUBBLING_EVENTS } from '../../consts/Input/input.const'
import { omit, pickWithRest } from '../Commons/commons.util'

/**
 * Filter attributes that should be applied to
 * the root element of an input component. Remaining
 * attributes should be passed to the <input> element inside.
 *
 * The `attrs.class` read in the early return subscribes a wrapping
 * `computed`: the attrs proxy tracks on `get` only, so with no attr at mount
 * nothing was read and the computed never re-ran (#1905).
 */
export function filterInputAttrs (attrs: Record<string, unknown>) {
    if (attrs.class === undefined && Object.keys(attrs).length === 0) return [{}, {}]
    const [events, props] = pickWithRest(attrs, [ON_REGEX])
    const inputEvents = omit(events, BUBBLING_EVENTS)
    const [rootAttrs, inputAttrs] = pickWithRest(props, ['class', 'style', 'id', /^data-/])
    Object.assign(rootAttrs, events)
    Object.assign(inputAttrs, inputEvents)
    return [rootAttrs, inputAttrs]
}
