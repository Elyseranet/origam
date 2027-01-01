import type {
    IBgColorProps,
    IColorProps
} from '../Commons/color.interface'
import type { IIntersectionObserverInit } from '../Commons/commons.interface'
import type { ILazyProps } from '../Commons/lazy.interface'
import type { IResponsiveProps } from '../Responsive/responsive.interface'
import type { ITransitionComponentProps } from '../Commons/transition-component.interface'

import type {
    TCrossOrigin,
    TFetchPriority,
    TReferrerPolicy
} from '../../types/Img/img.type'

export interface IImgProps extends IColorProps, IBgColorProps, IResponsiveProps, ITransitionComponentProps, ILazyProps {
    alt?: string
    cover?: boolean,
    /*****************************************************
     * draggable
     *
     * @description
     * Value of the native `draggable` attribute of the image.
     ****************************************************/
    draggable?: boolean
    /*****************************************************
     * gradient
     *
     * @description
     * Arguments of a `linear-gradient()` drawn behind the image, for example `to
     * top, black, transparent`.
     ****************************************************/
    gradient?: string
    /*****************************************************
     * lazySrc
     *
     * @description
     * Small placeholder image shown while the main image loads.
     ****************************************************/
    lazySrc?: string
    /*****************************************************
     * options
     *
     * @description
     * `IntersectionObserver` options used to start loading the image when it
     * comes into view.
     ****************************************************/
    options?: IIntersectionObserverInit
    /*****************************************************
     * sizes
     *
     * @description
     * Native `sizes` attribute of the image.
     ****************************************************/
    sizes?: string
    src?: string | ISrcObject
    /*****************************************************
     * crossorigin
     *
     * @description
     * Native `crossorigin` attribute of the image.
     ****************************************************/
    crossorigin?: TCrossOrigin
    /*****************************************************
     * fetchpriority
     *
     * @description
     * Native `fetchpriority` attribute, to raise or lower the loading priority.
     ****************************************************/
    fetchpriority?: TFetchPriority
    /*****************************************************
     * referrerpolicy
     *
     * @description
     * Native `referrerpolicy` attribute of the image.
     ****************************************************/
    referrerpolicy?: TReferrerPolicy
    srcset?: string
    /*****************************************************
     * position
     *
     * @description
     * CSS `object-position` of the image.
     ****************************************************/
    position?: string
}

export interface ISrcObject {
    src?: string
    srcset?: string
    lazySrc?: string
    aspectRatio: number
    alt?: string
}

/** Emits fired by `<OrigamImg>` — native <img> lifecycle (loadstart fires
 *  before the network request, load when the resource is fully decoded,
 *  error when the browser gives up). */
export interface IImgEmits {
    /*********************************************************
     * loadstart
     *
     * @description
     * Fired before the network request begins. Provides the resolved src.
     ********************************************************/
    (e: 'loadstart', value: { src: string }): void
    /*********************************************************
     * load
     *
     * @description
     * The content finished loading.
     ********************************************************/
    (e: 'load', value: { src: string }): void
    /*********************************************************
     * error
     *
     * @description
     * The image failed to load; carries its source.
     ********************************************************/
    (e: 'error', value: { src: string }): void
}

/** Slot signatures for `<OrigamImg>`. */
export interface IImgSlots {
    /*****************************************************
     * placeholder
     *
     * @description
     * Shown while the image loads, and on failure when there is no `error` slot.
     ****************************************************/
    placeholder?: () => any
    /*****************************************************
     * error
     *
     * @description
     * Shown when the image fails to load.
     ****************************************************/
    error?: () => any
    /*****************************************************
     * default
     *
     * @description
     * Content layered over the image.
     ****************************************************/
    default?: () => any
}

