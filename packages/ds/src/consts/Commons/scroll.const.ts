import { blockScrollStrategy, closeScrollStrategy, repositionScrollStrategy } from '../../utils/Commons/scroll.util'

export const SCROLL_STRATEGIES = {
    /*********************************************************
     * none
     *
     * @description
     * Leaves page scrolling untouched.
     ********************************************************/
    none: null,
    /*********************************************************
     * close
     *
     * @description
     * Closes the overlay on scroll.
     ********************************************************/
    close: closeScrollStrategy,
    /*********************************************************
     * block
     *
     * @description
     * Blocks page scrolling while the overlay is open.
     ********************************************************/
    block: blockScrollStrategy,
    /*********************************************************
     * reposition
     *
     * @description
     * Repositions the overlay on scroll.
     ********************************************************/
    reposition: repositionScrollStrategy
}
