import { ORIGAM_RIPPLE_STOP_KEY } from '../../consts/Commons/ripple.const'

/*********************************************************
 * TRippleEvent
 *
 * @description
 * Mouse, touch or keyboard event that can be marked to stop the ripple from
 * propagating.
 ********************************************************/
export type TRippleEvent = (MouseEvent | TouchEvent | KeyboardEvent) & { [ORIGAM_RIPPLE_STOP_KEY]?: boolean }
