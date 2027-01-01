import { ORIGAM_HOVER_STOP_KEY } from '../../consts/Commons/hover.const'

/*********************************************************
 * THoverEvent
 *
 * @description
 * Mouse or touch event that can be marked to stop the hover effect from
 * propagating.
 * @value MouseEvent & { [ORIGAM_HOVER_STOP_KEY]?: boolean; } :: Mouse event; setting the stop key on it keeps parent elements from reacting.
 * @value TouchEvent & { [ORIGAM_HOVER_STOP_KEY]?: boolean; } :: Touch event; setting the stop key on it keeps parent elements from reacting.
 ********************************************************/
export type THoverEvent = (
    /*********************************************************
     * MouseEvent
     *
     * @description
     * A mouse hover event.
     ********************************************************/
    MouseEvent |
    /*********************************************************
     * TouchEvent
     *
     * @description
     * A touch event.
     ********************************************************/
    TouchEvent) & { [ORIGAM_HOVER_STOP_KEY]?: boolean }
