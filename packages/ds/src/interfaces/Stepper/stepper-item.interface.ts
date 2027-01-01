import type { ICommonsComponentProps } from '../Commons/commons.interface'
import type { TIcon } from '../../types/Icon/icon.type'
import type { TStepperItemStatus } from '../../types/Stepper/stepper.type'

/*********************************************************
 * IStepperItemProps / IStepperItemEmits
 *
 * @description
 * Props/emits for `<OrigamStepperItem>` — the only consumer. Split out
 * of `interfaces/Stepper/stepper.interface.ts` under issue #364, which
 * used to hold two distinct component surfaces (Stepper / StepperItem)
 * in one file.
 ********************************************************/
export interface IStepperItemProps extends ICommonsComponentProps {
    index?: number
    title?: string
    subtitle?: string
    icon?: TIcon
    status?: TStepperItemStatus
    clickable?: boolean
}

/** Emits fired by `<OrigamStepperItem>` — click on a clickable step. */
export interface IStepperItemEmits {
    /*********************************************************
     * click
     *
     * @description
     * The element was clicked.
     ********************************************************/
    (e: 'click', index: number): void
}

/*********************************************************
 * IStepperItemSlotProps
 *
 * @description
 * Scope of the `prepend` and `append` slots of `<OrigamStepperItem>`.
 ********************************************************/
export interface IStepperItemSlotProps {
    /*********************************************************
     * index
     *
     * @description
     * Position of the step, starting at 0.
     ********************************************************/
    index: number
    /*********************************************************
     * status
     *
     * @description
     * State of the step.
     ********************************************************/
    status: TStepperItemStatus
}

/*********************************************************
 * IStepperItemSlots
 *
 * @description
 * Slots of `<OrigamStepperItem>`, adding content around the indicator and
 * label. `<OrigamStepper>` forwards them as `item-prepend` and
 * `item-append`.
 *
 * @remarks
 * Indicator icon, title and subtitle stay derived from props. The forwarding
 * in `items` mode keeps the connectors.
 ********************************************************/
export interface IStepperItemSlots {
    /*********************************************************
     * prepend
     *
     * @description
     * Content before the step indicator.
     ********************************************************/
    prepend?: (props: IStepperItemSlotProps) => any
    /*********************************************************
     * append
     *
     * @description
     * Content after the step label.
     ********************************************************/
    append?: (props: IStepperItemSlotProps) => any
}
