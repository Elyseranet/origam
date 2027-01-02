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
    /** Value of the native `draggable` attribute of the image. */
    draggable?: boolean
    /**
     * Arguments of a `linear-gradient()` drawn behind the image, for example `to
     * top, black, transparent`.
     */
    gradient?: string
    /** Small placeholder image shown while the main image loads. */
    lazySrc?: string
    /**
     * `IntersectionObserver` options used to start loading the image when it
     * comes into view.
     */
    options?: IIntersectionObserverInit
    /** Native `sizes` attribute of the image. */
    sizes?: string
    src?: string | ISrcObject
    /** Native `crossorigin` attribute of the image. */
    crossorigin?: TCrossOrigin
    /** Native `fetchpriority` attribute, to raise or lower the loading priority. */
    fetchpriority?: TFetchPriority
    /** Native `referrerpolicy` attribute of the image. */
    referrerpolicy?: TReferrerPolicy
    srcset?: string
    /** CSS `object-position` of the image. */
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
    /** Fired before the network request begins. Provides the resolved src. */
    (e: 'loadstart', value: { src: string }): void
    /** The content finished loading. */
    (e: 'load', value: { src: string }): void
    /** The image failed to load; carries its source. */
    (e: 'error', value: { src: string }): void
}

/** Slot signatures for `<OrigamImg>`. */
export interface IImgSlots {
    /** Shown while the image loads, and on failure when there is no `error` slot. */
    placeholder?: () => any
    /** Shown when the image fails to load. */
    error?: () => any
    /** Content layered over the image. */
    default?: () => any
}

