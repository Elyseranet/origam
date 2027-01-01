import type { IImgProps } from '../Img/img.interface'
import type { IWindowItemProps } from '../Window/window-item.interface'

export interface ICarouselItemProps extends IImgProps, IWindowItemProps {
    transition?: boolean | string
}

/** Slot signatures for `<OrigamCarouselItem>`. `content` / `error` /
 *  `placeholder` forward into the nested `<OrigamImg>`'s own named slots. */
export interface ICarouselItemSlots {
    /** Overrides the whole `<OrigamImg>`. */
    default?: () => any
    /*********************************************************
     * content
     *
     * @description
     * Content laid over the image.
     ********************************************************/
    content?: () => any
    /*********************************************************
     * error
     *
     * @description
     * Shown when the image fails to load.
     ********************************************************/
    error?: () => any
    /*********************************************************
     * placeholder
     *
     * @description
     * Shown while the image loads.
     ********************************************************/
    placeholder?: () => any
}

/*********************************************************
 * ICarouselItemEmits
 *
 * @description
 * `<OrigamCarouselItem>` only forwards props/slots to `<OrigamWindowItem>`
 * and `<OrigamImg>` — it never calls `emit(...)` in its own script.
 ********************************************************/
export interface ICarouselItemEmits {}
