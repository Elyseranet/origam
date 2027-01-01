import type { IScrollLock } from '../../interfaces/Commons/scroll.interface'

/*********************************************************
 * SCROLL_LOCKS
 *
 * @description
 * Elements whose scroll is currently locked, shared by all stacked
 * modals.
 ********************************************************/
export const SCROLL_LOCKS = new WeakMap<HTMLElement, IScrollLock>()
