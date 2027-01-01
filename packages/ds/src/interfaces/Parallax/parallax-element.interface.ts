import type { IBorderProps } from '../Commons/border.interface'
import type { IBox } from '../Commons/box.interface'
import type {
    ICommonsComponentProps,
    ITagProps
} from '../Commons/commons.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'

import type { TAnchor } from '../../types/Commons/anchor.type'
import type { TAxis } from '../../types/Commons/axis.type'
import type { TParallaxElementType } from '../../types/Parallax/parallax-element.type'
import type { TParallaxEvent } from '../../types/Parallax/parallax.type'
import type { TPoint } from '../../types/Commons/point.type'

/*********************************************************
 * IParallaxElementTypeProps
 *
 * @description
 * Movement type shared by parallax elements.
 ********************************************************/
export interface IParallaxElementTypeProps {
    /*********************************************************
     * type
     *
     * @description
     * How the element reacts to movement: `translate` (default), `rotate`,
     * `scale`, `scaleX`, `scaleY`, `depth`, `depth_inv` or `custom` (only sets
     * the `--origam-parallax__element---x` and `---y` variables).
     ********************************************************/
    type?: TParallaxElementType
}

/*********************************************************
 * IParallaxElementProps
 *
 * @description
 * Props of `<OrigamParallaxElement>`, an element that moves inside an
 * `<OrigamParallax>` host.
 ********************************************************/
export interface IParallaxElementProps extends ICommonsComponentProps, ITagProps, IPaddingProps, IMarginProps, IBorderProps, IRoundedProps, IElevationProps, IParallaxElementTypeProps {
    /*********************************************************
     * transformOrigin
     *
     * @description
     * CSS `transform-origin` of the element. Defaults to `center`.
     ********************************************************/
    transformOrigin?: TAnchor
    /*********************************************************
     * originX
     *
     * @description
     * Neutral point of the movement on the X axis, in percent of the host.
     * Defaults to 50, the centre.
     ********************************************************/
    originX?: number
    /*********************************************************
     * originY
     *
     * @description
     * Neutral point of the movement on the Y axis, in percent of the host.
     * Defaults to 50, the centre.
     ********************************************************/
    originY?: number
    /*********************************************************
     * strength
     *
     * @description
     * Intensity of the movement. Defaults to 10.
     ********************************************************/
    strength?: number
    /*********************************************************
     * axis
     *
     * @description
     * Restricts the movement to one axis.
     ********************************************************/
    axis?: TAxis
    /*********************************************************
     * maxX
     *
     * @description
     * Upper limit of the movement on the X axis.
     ********************************************************/
    maxX?: number
    /*********************************************************
     * maxY
     *
     * @description
     * Upper limit of the movement on the Y axis.
     ********************************************************/
    maxY?: number
    /*********************************************************
     * minX
     *
     * @description
     * Lower limit of the movement on the X axis.
     ********************************************************/
    minX?: number
    /*********************************************************
     * minY
     *
     * @description
     * Lower limit of the movement on the Y axis.
     ********************************************************/
    minY?: number
    /*********************************************************
     * cycle
     *
     * @description
     * Number of sine cycles the movement completes across the host. Below 1
     * (default 0), the movement is linear.
     ********************************************************/
    cycle?: number
    /*********************************************************
     * audioIndex
     *
     * @description
     * Index of the audio frequency band that drives the element while the host
     * plays audio. Defaults to 50.
     ********************************************************/
    audioIndex?: number
}

/*********************************************************
 * IParallaxElementMovement
 *
 * @description
 * Input of the computation of a linear element movement.
 ********************************************************/
export interface IParallaxElementMovement {
    /*********************************************************
     * x
     *
     * @description
     * Horizontal position of the movement source.
     ********************************************************/
    x: number,
    /*********************************************************
     * y
     *
     * @description
     * Vertical position of the movement source.
     ********************************************************/
    y: number,
    /*********************************************************
     * target
     *
     * @description
     * Box of the host element, returned unchanged with the result.
     ********************************************************/
    target?: DOMRect | IBox,
    /*********************************************************
     * originX
     *
     * @description
     * Neutral point on the X axis, in percent.
     ********************************************************/
    originX?: number,
    /*********************************************************
     * originY
     *
     * @description
     * Neutral point on the Y axis, in percent.
     ********************************************************/
    originY?: number,
    /*********************************************************
     * strength
     *
     * @description
     * Multiplier applied to the offset.
     ********************************************************/
    strength: number,
    /*********************************************************
     * event
     *
     * @description
     * Event that drives the movement: `move`, `scroll` or `orientation`.
     ********************************************************/
    event: TParallaxEvent,
    /*********************************************************
     * minX
     *
     * @description
     * Lower limit of the X result.
     ********************************************************/
    minX?: number,
    /*********************************************************
     * minY
     *
     * @description
     * Lower limit of the Y result.
     ********************************************************/
    minY?: number,
    /*********************************************************
     * maxX
     *
     * @description
     * Upper limit of the X result.
     ********************************************************/
    maxX?: number,
    /*********************************************************
     * maxY
     *
     * @description
     * Upper limit of the Y result.
     ********************************************************/
    maxY?: number,
}

/*********************************************************
 * IParallaxElementEmits
 *
 * @description
 * `<OrigamParallaxElement>` emits nothing of its own — the transform
 * is purely reactive to the injected parent `<OrigamParallax>` state.
 ********************************************************/
export interface IParallaxElementEmits {}

/** Slot signatures for `<OrigamParallaxElement>`. */
export interface IParallaxElementSlots {
    /*********************************************************
     * default
     *
     * @description
     * Content that moves with the element.
     ********************************************************/
    default?: () => any
}

/*********************************************************
 * IParallaxElementCicle
 *
 * @description
 * Input of the computation of a cyclic element movement.
 ********************************************************/
export interface IParallaxElementCicle {
    /*********************************************************
     * referencePosition
     *
     * @description
     * Position the cycle is computed from: the pointer, or the origin on scroll.
     ********************************************************/
    referencePosition: TPoint,
    /*********************************************************
     * shape
     *
     * @description
     * Box of the host element.
     ********************************************************/
    shape: IBox,
    /*********************************************************
     * event
     *
     * @description
     * Event that drives the movement; on `scroll` the window size replaces the
     * host size.
     ********************************************************/
    event: TParallaxEvent,
    /*********************************************************
     * cycles
     *
     * @description
     * Number of sine cycles across the range.
     ********************************************************/
    cycles: number,
    /*********************************************************
     * strength
     *
     * @description
     * Multiplier applied to the movement.
     ********************************************************/
    strength: number,
}
