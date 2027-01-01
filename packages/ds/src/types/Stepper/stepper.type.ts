import type OrigamStepper from '../../components/Stepper/OrigamStepper.vue'
import type OrigamStepperItem from '../../components/Stepper/OrigamStepperItem.vue'
import { STEPPER_ITEM_STATUS } from '../../enums/Stepper/stepper.enum'
import type { TDirection } from '../Commons/direction.type'

/*********************************************************
 * TOrigamStepper
 *
 * @description
 * Instance type of `<OrigamStepper>`, for typing a template ref.
 ********************************************************/
export type TOrigamStepper = InstanceType<typeof OrigamStepper>
/*********************************************************
 * TOrigamStepperItem
 *
 * @description
 * Instance type of `<OrigamStepperItem>`, for typing a template ref.
 ********************************************************/
export type TOrigamStepperItem = InstanceType<typeof OrigamStepperItem>

/**
 * Layout axis of `<OrigamStepper>`. Mirrors the global `TDirection` so
 * the stepper plays nicely with the rest of the design system's
 * direction props.
 */
export type TStepperOrientation = TDirection

export type TStepperItemStatus = `${STEPPER_ITEM_STATUS}`
