import { ORIGAM_RIPPLE_STOP_KEY } from '../../consts/Commons/ripple.const'

/*********************************************************
 * TRippleEvent
 *
 * @description
 * Mouse, touch or keyboard event that can be marked to stop the ripple from
 * propagating.
 * @value MouseEvent & { [ORIGAM_RIPPLE_STOP_KEY]?: boolean; } :: Mouse event; setting the stop key on it keeps parent elements from reacting.
 * @value TouchEvent & { [ORIGAM_RIPPLE_STOP_KEY]?: boolean; } :: Touch event; setting the stop key on it keeps parent elements from reacting.
 * @value KeyboardEvent & { [ORIGAM_RIPPLE_STOP_KEY]?: boolean; } :: Keyboard event; setting the stop key on it keeps parent elements from reacting.
 ********************************************************/
export type TRippleEvent = (
    /*********************************************************
     * MouseEvent
     *
     * @description
     * A mouse event that starts or stops a ripple.
     ********************************************************/
    MouseEvent |
    /*********************************************************
     * TouchEvent
     *
     * @description
     * A touch event that starts or stops a ripple.
     ********************************************************/
    TouchEvent |
    /*********************************************************
     * KeyboardEvent
     *
     * @description
     * A key event that starts or stops a ripple.
     ********************************************************/
    KeyboardEvent) & { [ORIGAM_RIPPLE_STOP_KEY]?: boolean }
