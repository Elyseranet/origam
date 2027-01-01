import type { IIntersectDirectiveBinding, IIntersectHtmlElement } from '../../interfaces/Commons/intersect.interface'

/**
 * Unmount intersect.
 *
 * @param el      …
 * @param binding …
 */
export function unmountIntersect (el: IIntersectHtmlElement, binding: IIntersectDirectiveBinding) {
    const observe = el._observe?.[binding.instance!.$.uid]
    if (!observe) return

    observe.observer.unobserve(el)
    delete el._observe![binding.instance!.$.uid]
}

const _warnedIntersectTupleTags = new Set<string>()

/*********************************************************
 * warnIntersectTupleBinding
 *
 * @description
 * Warns once in development when `v-intersect` is bound to an array,
 * which never calls the handler.
 *
 * @param el Element carrying the directive.
 * @param value Directive binding value.
 * @returns Nothing; logs the warning.
 *
 * @remarks
 * The `withDirectives` tuple `[{ handler, options }, null, ['once']]` is not
 * a binding value: the directive reads `.handler` / `.options` off it and
 * gets `undefined`, and `once` is never read. Use `v-intersect.once="{
 * handler, options }"`.
 ********************************************************/
export function warnIntersectTupleBinding (el: HTMLElement, value: unknown): void {
    if (!Array.isArray(value)) return
    if (typeof console === 'undefined') return
    if (!import.meta.env?.DEV) return

    const tag = el.tagName.toLowerCase()
    if (_warnedIntersectTupleTags.has(tag)) return
    _warnedIntersectTupleTags.add(tag)

    console.warn(
        `[origam] v-intersect on <${tag}> is bound to an array (the withDirectives tuple): ` +
        'the handler will never be called. Bind { handler, options } and use the modifier, e.g. v-intersect.once="{ handler, options }".'
    )
}
