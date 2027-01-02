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
    /**
     * How the element reacts to movement: `translate` (default), `rotate`,
     * `scale`, `scaleX`, `scaleY`, `depth`, `depth_inv` or `custom` (only sets
     * the `--origam-parallax__element---x` and `---y` variables).
     */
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
    /** CSS `transform-origin` of the element. Defaults to `center`. */
    transformOrigin?: TAnchor
    /**
     * Neutral point of the movement on the X axis, in percent of the host.
     * Defaults to 50, the centre.
     */
    originX?: number
    /**
     * Neutral point of the movement on the Y axis, in percent of the host.
     * Defaults to 50, the centre.
     */
    originY?: number
    /** Intensity of the movement. Defaults to 10. */
    strength?: number
    /** Restricts the movement to one axis. */
    axis?: TAxis
    /** Upper limit of the movement on the X axis. */
    maxX?: number
    /** Upper limit of the movement on the Y axis. */
    maxY?: number
    /** Lower limit of the movement on the X axis. */
    minX?: number
    /** Lower limit of the movement on the Y axis. */
    minY?: number
    /**
     * Number of sine cycles the movement completes across the host. Below 1
     * (default 0), the movement is linear.
     */
    cycle?: number
    /**
     * Index of the audio frequency band that drives the element while the host
     * plays audio. Defaults to 50.
     */
    audioIndex?: number
}

/*********************************************************
 * IParallaxElementMovement
 *
 * @description
 * Input of the computation of a linear element movement.
 ********************************************************/
export interface IParallaxElementMovement {
    /** Horizontal position of the movement source. */
    x: number,
    /** Vertical position of the movement source. */
    y: number,
    /** Box of the host element, returned unchanged with the result. */
    target?: DOMRect | IBox,
    /** Neutral point on the X axis, in percent. */
    originX?: number,
    /** Neutral point on the Y axis, in percent. */
    originY?: number,
    /** Multiplier applied to the offset. */
    strength: number,
    /** Event that drives the movement: `move`, `scroll` or `orientation`. */
    event: TParallaxEvent,
    /** Lower limit of the X result. */
    minX?: number,
    /** Lower limit of the Y result. */
    minY?: number,
    /** Upper limit of the X result. */
    maxX?: number,
    /** Upper limit of the Y result. */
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
    /** Content that moves with the element. */
    default?: () => any
}

/*********************************************************
 * IParallaxElementCicle
 *
 * @description
 * Input of the computation of a cyclic element movement.
 ********************************************************/
export interface IParallaxElementCicle {
    /** Position the cycle is computed from: the pointer, or the origin on scroll. */
    referencePosition: TPoint,
    /** Box of the host element. */
    shape: IBox,
    /**
     * Event that drives the movement; on `scroll` the window size replaces the
     * host size.
     */
    event: TParallaxEvent,
    /** Number of sine cycles across the range. */
    cycles: number,
    /** Multiplier applied to the movement. */
    strength: number,
}
