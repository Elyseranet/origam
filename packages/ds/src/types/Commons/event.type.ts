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
 ********************************************************/
export type TEventListenerTarget = MaybeRefOrGetter<EventTarget | null | undefined>
