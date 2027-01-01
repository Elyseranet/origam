import type { TOpacity } from '../../types/Commons/opacity.type'

/*********************************************************
 * IOpacityProps
 *
 * @description
 * Opacity of the whole element.
 ********************************************************/
export interface IOpacityProps {
    /*********************************************************
     * opacity
     *
     * @description
     * Element opacity. A number `<= 1` is a CSS fraction (`0.7`); a number
     * `> 1` is a 0..100 percentage naming a token rung (`70`). Any other
     * string passes through verbatim (`'50%'`, `'var(...)'`, `'calc(...)'`).
     *
     * @description
     * See {@link TOpacity} for why the fraction/percent split sits at 1.
     ********************************************************/
    opacity?: TOpacity
}
