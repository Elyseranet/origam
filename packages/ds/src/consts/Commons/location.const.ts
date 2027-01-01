import { connectedLocationStrategy, staticLocationStrategy } from '../../utils/Commons/location.util'

export const OPPOSITE_MAP = {
    center: 'center',
    top: 'bottom',
    bottom: 'top',
    left: 'right',
    right: 'left',
    start: 'right',
    end: 'left'
}

export const LOCATION_STRATEGIES = {
    /*********************************************************
     * static
     *
     * @description
     * Places the content at a fixed viewport position, usually centered.
     ********************************************************/
    static: staticLocationStrategy, // specific viewport position, usually centered
    /*********************************************************
     * connected
     *
     * @description
     * Places the content next to the element it is connected to.
     ********************************************************/
    connected: connectedLocationStrategy // connected to a certain element
}
