import { ORIGAM_HOVER_STOP_KEY } from '../../consts/Commons/hover.const'

/*********************************************************
 * THoverEvent
 *
 * @description
 * Mouse or touch event that can be marked to stop the hover effect from
 * propagating.
 ********************************************************/
export type THoverEvent = (MouseEvent | TouchEvent) & { [ORIGAM_HOVER_STOP_KEY]?: boolean }
