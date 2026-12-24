import type { IScrollLock } from '../../interfaces/Commons/scroll.interface'

/*********************************************************
 * Scroll locks
 *
 * @description
 * Elements whose scroll is currently locked, shared by every stacked modal (#2052).
 ********************************************************/
export const SCROLL_LOCKS = new WeakMap<HTMLElement, IScrollLock>()
