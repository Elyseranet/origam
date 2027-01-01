import type { MaybeRefOrGetter } from 'vue'

/*********************************************************
 * TEventHandler
 *
 * @description
 * Handler of a DOM event.
 ********************************************************/
export type TEventHandler = (event: Event) => any

/*********************************************************
 * TEventListenerTarget
 *
 * @description
 * Target of `useEventListener`: an event target, a ref to one, or a getter
 * returning one.
 *
 * @remarks
 * The `MaybeRefOrGetter` form covers an element not yet mounted or a ref
 * reassigned over time.
 * @value Ref<EventTarget, EventTarget> :: Ref holding the target.
 * @value ShallowRef<EventTarget, EventTarget> :: Shallow ref holding the target.
 * @value WritableComputedRef<EventTarget, EventTarget> :: Writable computed returning the target.
 * @value ComputedRef<EventTarget> :: Computed returning the target.
 * @value () => EventTarget :: Getter returning the target.
 ********************************************************/
export type TEventListenerTarget = MaybeRefOrGetter<
    /*********************************************************
     * EventTarget
     *
     * @description
     * The target to listen on, given directly, as a ref or as a getter.
     ********************************************************/
    EventTarget | null | undefined>
