import type { ComputedRef, Ref } from 'vue'
import type {
    IBgColorProps,
    IColorProps
} from '../Commons/color.interface'
import type { IBorderProps } from '../Commons/border.interface'
import type { ICommonsComponentProps } from '../Commons/commons.interface'
import type { IDensityProps } from '../Commons/density.interface'
import type { IDimensionProps } from '../Commons/dimension.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'
import type { ISizeProps } from '../Commons/size.interface'
import type { IStepperItemSlotProps } from './stepper-item.interface'
import type { TIcon } from '../../types/Icon/icon.type'
import type {
    TStepperItemStatus,
    TStepperOrientation
} from '../../types/Stepper/stepper.type'

/*********************************************************
 * IStepperItem / IStepperProps / IStepperProvide
 *
 * @description
 * `IStepperItemProps` / `IStepperItemEmits` (the actual
 * `<OrigamStepperItem>` component surface) moved out to
 * `interfaces/Stepper/stepper-item.interface.ts` under issue #364 —
 * this file used to hold both distinct component surfaces
 * (Stepper / StepperItem).
 ********************************************************/
export interface IStepperItem {
    title: string
    subtitle?: string
    icon?: TIcon
    status?: TStepperItemStatus
}

export interface IStepperProps extends ICommonsComponentProps, IColorProps, IBgColorProps, ISizeProps, IDensityProps, IDimensionProps, IElevationProps, IMarginProps, IPaddingProps, IRoundedProps, IBorderProps {
    /*********************************************************
     * items
     *
     * @description
     * Steps to render, when not composing them in the default slot.
     ********************************************************/
    items?: IStepperItem[]
    modelValue?: number
    /*********************************************************
     * orientation
     *
     * @description
     * Lays the steps out in a row (default) or a column.
     ********************************************************/
    orientation?: 'horizontal' | 'vertical'
    /*********************************************************
     * clickable
     *
     * @description
     * Lets the user select a step by clicking it.
     ********************************************************/
    clickable?: boolean
    /*********************************************************
     * showConnectors
     *
     * @description
     * Draws connector lines between the steps.
     ********************************************************/
    showConnectors?: boolean
}

export interface IStepperProvide {
    modelValue: Ref<number>
    orientation: ComputedRef<TStepperOrientation>
    clickable: ComputedRef<boolean>
    color: ComputedRef<string | undefined>
}

/** Emits fired by `<OrigamStepper>` — v-model echo for the active step. */
export interface IStepperEmits {
    /*********************************************************
     * update:modelValue
     *
     * @description
     * The bound value changed.
     ********************************************************/
    (e: 'update:modelValue', value: number): void
}

/** Slot signatures for `<OrigamStepper>`. */
export interface IStepperSlots {
    /** Overrides the whole auto-generated item list. */
    default?: () => any
    /*********************************************************
     * item-prepend
     *
     * @description
     * Content before each step indicator in `items` mode; receives `index`,
     * `status` and `item`.
     ********************************************************/
    'item-prepend'?: (props: IStepperItemSlotProps & { item: IStepperItem }) => any
    /*********************************************************
     * item-append
     *
     * @description
     * Content after each step label in `items` mode; receives `index`, `status`
     * and `item`.
     ********************************************************/
    'item-append'?: (props: IStepperItemSlotProps & { item: IStepperItem }) => any
}
