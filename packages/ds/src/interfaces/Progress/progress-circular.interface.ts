import type { IProgressTypeProps } from './progress.interface'
import type { ISizeProps } from '../Commons/size.interface'

export interface IProgressCircularProps extends IProgressTypeProps, ISizeProps {
    rotate?: string | number
}

/*********************************************************
 * IProgressCircularEmits
 *
 * @description
 * Events of `<OrigamProgressCircular>`.
 ********************************************************/
export interface IProgressCircularEmits {}

/** Slot signatures for `<OrigamProgressCircular>`. */
export interface IProgressCircularSlots {
    /*********************************************************
     * default
     *
     * @description
     * Content in the centre of the circle; receives the current `value`.
     ********************************************************/
    default?: (data: { value: number }) => any
}
