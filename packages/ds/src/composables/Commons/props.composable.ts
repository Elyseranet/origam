import type { IFilterPropsOptions } from '../../interfaces/Commons/commons.interface'

import { pick } from '../../utils/Commons/commons.util'

import { ExtractPropTypes } from "vue"

/*********************************************************
 * useProps
 *
 * Returns `filterProps`, which picks from a props object only the keys a component declares,
 * so a wrapper can forward its resolved props to an internal root component.
 *
 * ## The template-ref forwarding pattern, and its one-tick delta
 *
 * 39 components (68 call sites, re-derive with
 *     grep -rlE "Ref\.value\??\.filterProps" packages/ds/src/components/
 * ) forward their resolved props to an INTERNAL ROOT component through that
 * child's own exposed `filterProps`, reached via a TEMPLATE REF:
 *
 *     const childRef = ref<TOrigamChild>()
 *     const childProps = computed(() => childRef.value?.filterProps(props, […]))
 *
 * A template ref is `undefined` during the first render — it is assigned while
 * that very render is being patched. So render 1 binds NOTHING and the child
 * paints with its OWN resolved value; assigning the ref invalidates the
 * computed, and render 2 delivers the parent's. Before ADR-005's theme-props
 * resolver landed, the parent's value often never arrived at all, so the
 * mismatch was PERMANENT and read as an ordinary bug; the resolver turned it
 * into a one-tick transient.
 *
 * ## Measured: the transient is real, and it is NOT observable
 *
 * The delta is real. Reading `wrapper.html()` synchronously after `mount()`
 * and again after `nextTick()` differs on 13 of the 16 sampled mountable
 * components (Switch, TextField, Checkbox, Radio, Select, NumberField,
 * PasswordField, RatingField, TextareaField, FileField, Carousel, ColorPicker,
 * DatePicker; Btn, Field and SliderField are stable). On OrigamSwitch the
 * difference is one class: `origam-input--density-default` (the child's own
 * themed value) becomes `origam-input--density-compact` (the parent's).
 *
 * It is nevertheless invisible, because Vue flushes the invalidated re-render
 * on a MICROTASK, and the browser paints only at the end of a task — after the
 * microtask checkpoint. Measured in Chromium against the built Histoire with a
 * per-animation-frame sampler (rAF callbacks run immediately before that
 * frame's paint, so the sample sequence IS the sequence a user could see):
 * 10 cold loads × 40 frames = 400 painted frames of the OrigamSwitch root,
 * sampling both the density class and `offsetHeight` (density moves geometry).
 * Every one of the 400: `compact@76`. Zero frames carried the stale value, and
 * the height never jumped.
 *
 * ⛔ So do NOT refactor these 68 sites to avoid the template ref on
 * "flash" grounds — there is no flash to fix, and the change would touch 39
 * components at once. If you have a DIFFERENT reason to move off template refs
 * (SSR, or a `watch`/`computed` in a consumer observing the intermediate
 * value, which IS reachable unlike the paint), state that reason: it is not
 * this one.
 ********************************************************/
export function useProps<T extends object> (props: T): IFilterPropsOptions<T> {
    const filterProps = <U extends Partial<ExtractPropTypes<T>>> (
        properties: U,
        excludes: string[] = defaultExcludes
    ) => pickDeclared(properties, Object.keys(props), excludes) as Partial<U>

    return {filterProps, props}
}

const defaultExcludes = ['class', 'style', 'id']

function pickDeclared (properties: object, declared: string[], excludes: string[]) {
    const propKeys = declared.filter(key => !excludes.includes(key)) as never[]
    const picked = pick(properties, propKeys) as Record<string, unknown>
    /*********************************************************
     * Undefined keys are dropped
     *
     * @description
     * ⛔ In a `v-bind`, Vue coerces an `undefined` Boolean prop to `false`,
     * which would silently override the `withDefaults` of the child.
     ********************************************************/
    for (const key of Object.keys(picked)) {
        if (picked[key] === undefined) delete picked[key]
    }
    return picked
}

/*********************************************************
 * filterPropsOf
 *
 * @description
 * Same output as `childRef.value?.filterProps(props, excludes)`, but the child's
 * declared prop names are read from its STATIC component definition instead of
 * through a template ref. The ref is `undefined` on the server and during
 * hydration, so every relayed prop (`id`, `variant`, `rounded`…) was missing
 * from the SSR HTML and arrived one tick after mount, with no hydration warning.
 ********************************************************/
export function filterPropsOf (
    component: object,
    properties: object,
    excludes: string[] = defaultExcludes
): Record<string, unknown> {
    const declared = (component as { props?: unknown }).props
    return pickDeclared(properties, Array.isArray(declared) ? declared : Object.keys(declared ?? {}), excludes)
}

/*********************************************************
 * pickPassed
 *
 * @description
 * Keeps, among relayed props, only those the consumer (or the theme) set on
 * the relaying component. Vue resolves every unset boolean-typed prop to
 * `false` and `withDefaults` fills the rest, so relaying `filterPropsOf`'s
 * raw output makes the receiving group believe they were passed and impose
 * them on its children, over the children's themed values.
 ********************************************************/
export function pickPassed (
    relayed: Record<string, unknown>,
    wasPropPassed: (key: string) => boolean,
    child?: object
): Record<string, unknown> {
    return Object.fromEntries(Object.entries(relayed).filter(([key, value]) =>
        wasPropPassed(key) || (child !== undefined && !isChildDefault(child, key, value))
    ))
}

/*********************************************************
 * isChildDefault — #1862
 *
 * True when `value` is exactly what `child` would resolve on its own for
 * `key` (its declared default, `false` for an unset boolean). Passing
 * `child` to `pickPassed` keeps a parent default that DIFFERS from the
 * child's — a composite that deliberately declares another default
 * (Menu's `location`, Dialog's `transition`…) still imposes it — and drops
 * the ones that merely echo the child's, which is what hid its theme.
 ********************************************************/
function isChildDefault (child: object, key: string, value: unknown): boolean {
    const declared = (child as { props?: Record<string, { type?: unknown, default?: unknown }> }).props?.[key]
    if (declared === undefined) return false
    const types = [declared.type].flat()
    const raw = declared.default
    const resolved = typeof raw === 'function' && !types.includes(Function) ? (raw as () => unknown)() : raw
    const childDefault = resolved === undefined && types.includes(Boolean) ? false : resolved
    return Object.is(value, childDefault) || (typeof value === 'object' && JSON.stringify(value) === JSON.stringify(childDefault))
}
