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
 ********************************************************/
export type TEventListenerTarget = MaybeRefOrGetter<EventTarget | null | undefined>
