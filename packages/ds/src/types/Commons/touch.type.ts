import { TOUCH_EVENTS } from '../../enums/Commons/touch.enum'
import type { ITouchData, ITouchHandlers } from '../../interfaces/Commons/touch.interface'

/*********************************************************
 * TTouchWrapper
 *
 * @description
 * Touch handlers together with the tracked gesture data.
 ********************************************************/
export type TTouchWrapper = ITouchHandlers & ITouchData

/*********************************************************
 * TTouchEvent
 *
 * @description
 * Touch event name: `touchstart`, `touchend` or `touchmove`.
 ********************************************************/
export type TTouchEvent = `${TOUCH_EVENTS}`
