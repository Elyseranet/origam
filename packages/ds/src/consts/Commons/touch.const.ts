/*********************************************************
 * TOUCH_EDGE_ZONE_PX
 *
 * @description
 * Distance (px) from the screen edge inside which a `touchstart` arms the
 * drag gesture even though the element is closed — the "grab handle" band
 * a temporary drawer is opened from.
 ********************************************************/
export const TOUCH_EDGE_ZONE_PX = 25

/*********************************************************
 * TOUCH_DRAG_THRESHOLD_PX
 *
 * @description
 * Movement (px) on the gesture's own axis before an armed touch is
 * promoted to a real drag. The same value also disqualifies the gesture
 * when the movement happens on the OTHER axis first (the user is
 * scrolling, not dragging).
 ********************************************************/
export const TOUCH_DRAG_THRESHOLD_PX = 3

/*********************************************************
 * TOUCH_FLING_VELOCITY_X
 *
 * @description
 * Horizontal swipe speed above which releasing opens or closes
 * according to the swipe direction.
 *
 * @remarks
 * The two axes deliberately do not share a value.
 ********************************************************/
export const TOUCH_FLING_VELOCITY_X = 400

/*********************************************************
 * TOUCH_FLING_VELOCITY_Y
 *
 * @description
 * Vertical swipe speed above which releasing opens or closes
 * according to the swipe direction.
 ********************************************************/
export const TOUCH_FLING_VELOCITY_Y = 3

/*********************************************************
 * TOUCH_SETTLE_PROGRESS
 *
 * @description
 * Drag progress (0 → 1) above which a released gesture settles OPEN when
 * no fling was detected — i.e. dragged past halfway.
 ********************************************************/
export const TOUCH_SETTLE_PROGRESS = 0.5

/*********************************************************
 * TOUCH_OPEN_DIRECTION_BY_POSITION
 *
 * @description
 * For an element anchored on a given edge, the fling direction that
 * OPENS it. Flinging the other way closes it.
 *
 * @description
 * Values match the direction vocabulary `useVelocity().direction`
 * returns (`'left' | 'right' | 'up' | 'down'`).
 ********************************************************/
export const TOUCH_OPEN_DIRECTION_BY_POSITION = {
    /*********************************************************
     * left
     *
     * @description
     * An element on the left edge opens with a fling to the right.
     ********************************************************/
    left: 'right',
    /*********************************************************
     * right
     *
     * @description
     * An element on the right edge opens with a fling to the left.
     ********************************************************/
    right: 'left',
    /*********************************************************
     * top
     *
     * @description
     * An element on the top edge opens with a downward fling.
     ********************************************************/
    top: 'down',
    /*********************************************************
     * bottom
     *
     * @description
     * An element on the bottom edge opens with an upward fling.
     ********************************************************/
    bottom: 'up'
} as const
