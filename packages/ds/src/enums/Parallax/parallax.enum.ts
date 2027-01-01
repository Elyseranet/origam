export enum PARALLAX_DIRECTION {
    /*********************************************************
     * VERTICAL
     *
     * @description
     * Effect applies along the vertical (Y) axis only.
     ********************************************************/
    VERTICAL = 'vertical',
    /*********************************************************
     * HORIZONTAL
     *
     * @description
     * Effect applies along the horizontal (X) axis only.
     ********************************************************/
    HORIZONTAL = 'horizontal',
    /*********************************************************
     * BOTH
     *
     * @description
     * Effect applies along both X and Y axes simultaneously.
     ********************************************************/
    BOTH = 'both'
}

export enum PARALLAX_EASING {
    /*********************************************************
     * LINEAR
     *
     * @description
     * No easing — the element moves at a constant rate relative to scroll.
     ********************************************************/
    LINEAR = 'linear',
    /*********************************************************
     * EASE_OUT
     *
     * @description
     * Deceleration easing — the element slows down as it reaches its target position.
     ********************************************************/
    EASE_OUT = 'ease-out',
    /*********************************************************
     * SPRING
     *
     * @description
     * Spring physics — the element overshoots slightly and settles with a natural bounce.
     ********************************************************/
    SPRING = 'spring'
}

export enum PARALLAX_EVENT {
    /*********************************************************
     * MOVE
     *
     * @description
     * Effect is driven by the mousemove event — element tracks the pointer position.
     ********************************************************/
    MOVE = 'move',
    /*********************************************************
     * SCROLL
     *
     * @description
     * Effect is driven by the scroll event — element moves with page scroll progress.
     ********************************************************/
    SCROLL = 'scroll',
    /*********************************************************
     * ORIENTATION
     *
     * @description
     * Effect is driven by the deviceorientation event — element reacts to gyroscope tilt (mobile).
     ********************************************************/
    ORIENTATION = 'orientation'
}

/*********************************************************
 * PARALLAX_ORIGIN
 *
 * @description
 * Reference point of the parallax progress: the viewport (default) or the top
 * of the page.
 ********************************************************/
export enum PARALLAX_ORIGIN {
    /*********************************************************
     * VIEWPORT
     *
     * @description
     * Progress measured from the viewport.
     ********************************************************/
    VIEWPORT = 'viewport',
    /*********************************************************
     * PAGE_TOP
     *
     * @description
     * Progress measured from the top of the page.
     ********************************************************/
    PAGE_TOP = 'page-top'
}
