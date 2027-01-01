import type { IStackProvide } from '../../interfaces/Commons/stack.interface'

import type { InjectionKey } from 'vue'
import { reactive } from 'vue'

export const ORIGAM_STACK_KEY: InjectionKey<IStackProvide> = Symbol.for('origam:stack')

export const GLOBAL_STACK = reactive<Array<[uid: number, zIndex: number]>>([])

/*********************************************************
 * STACK_Z_INDEX_STEP
 *
 * @description
 * Z-index gap between two stacked overlays.
 *
 * @remarks
 * Leaves room for an overlay to layer its internals (scrim, content, close
 * button) within its own band.
 ********************************************************/
export const STACK_Z_INDEX_STEP = 10

/*********************************************************
 * KEYDOWN_STACK_TOP
 *
 * @description
 * Topmost overlay level recorded when each keyboard event starts, so
 * one keypress closes only one overlay.
 *
 * @remarks
 * Recorded in the capture phase on `window`: a handler lower down (a select
 * closing its menu) can pop an overlay before the other `window` listeners
 * run.
 ********************************************************/
export const KEYDOWN_STACK_TOP = new WeakMap<Event, number | undefined>()
