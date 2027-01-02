export enum SCROLL_BEHAVIOR {
    /** Toolbar slides out of view when the user scrolls down and reappears on scroll up. */
    HIDE = 'hide',
    /** Inverted hide — toolbar shows when scrolling down and hides when scrolling up. */
    INVERTED = 'inverted',
    /** Toolbar shrinks (collapses) its height as the user scrolls down. */
    COLLAPSE = 'collapse',
    /** Toolbar gains an elevation shadow when the page is scrolled away from the top. */
    ELEVATED = 'elevate',
    /** Toolbar enters an active/highlighted state when the page is scrolled. */
    ACTIVE = 'active',
}
