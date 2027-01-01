export enum SCROLL_BEHAVIOR {
    /*********************************************************
     * HIDE
     *
     * @description
     * Toolbar slides out of view when the user scrolls down and reappears on scroll up.
     ********************************************************/
    HIDE = 'hide',
    /*********************************************************
     * INVERTED
     *
     * @description
     * Inverted hide — toolbar shows when scrolling down and hides when scrolling up.
     ********************************************************/
    INVERTED = 'inverted',
    /*********************************************************
     * COLLAPSE
     *
     * @description
     * Toolbar shrinks (collapses) its height as the user scrolls down.
     ********************************************************/
    COLLAPSE = 'collapse',
    /*********************************************************
     * ELEVATED
     *
     * @description
     * Toolbar gains an elevation shadow when the page is scrolled away from the top.
     ********************************************************/
    ELEVATED = 'elevate',
    /*********************************************************
     * ACTIVE
     *
     * @description
     * Toolbar enters an active/highlighted state when the page is scrolled.
     ********************************************************/
    ACTIVE = 'active',
}
