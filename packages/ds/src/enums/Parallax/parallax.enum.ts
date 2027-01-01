export enum PARALLAX_DIRECTION {
    VERTICAL = 'vertical',
    HORIZONTAL = 'horizontal',
    BOTH = 'both'
}

export enum PARALLAX_EASING {
    LINEAR = 'linear',
    EASE_OUT = 'ease-out',
    SPRING = 'spring'
}

export enum PARALLAX_EVENT {
    MOVE = 'move',
    SCROLL = 'scroll',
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
    VIEWPORT = 'viewport',
    PAGE_TOP = 'page-top'
}
