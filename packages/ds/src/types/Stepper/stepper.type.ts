import type OrigamStepper from '../../components/Stepper/OrigamStepper.vue'
import type { TDirection } from '../Commons/direction.type'

/*********************************************************
 * TOrigamStepper
 *
 * @description
 * Instance type of `<OrigamStepper>`, for typing a template ref.
 ********************************************************/
export type TOrigamStepper = InstanceType<typeof OrigamStepper>

/**
 * Layout axis of `<OrigamStepper>`. Mirrors the global `TDirection` so
 * the stepper plays nicely with the rest of the design system's
 * direction props.
 */
export type TStepperOrientation = TDirection
