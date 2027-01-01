import type { ICommonsComponentProps } from '../Commons/commons.interface'
import type { ILoaderProps } from '../Commons/loader.interface'
import type { IFormProps } from '../Form/form.interface'
import type { IStepperProps } from '../Stepper/stepper.interface'
import type { TWizardFormValues } from '../../types/WizardForm/wizard-form.type'

/*********************************************************
 * IWizardFormProps
 *
 * @description
 * Props of `<OrigamWizardForm>`, a composition of `<OrigamStepper>` (progress)
 * and one `<OrigamForm>` per step (validation). `items`, `clickable`,
 * `orientation`... go to the stepper, `disabled`, `validateOn`... to every form.
 * `modelValue` aggregates the values of all steps; the active step is `step`.
 *
 * @description
 * `loading` marks the parent's request as in flight: the actions are busy and
 * `submit` cannot fire. Without it, the finish button is usable again as soon
 * as validation ends, so the same values can be sent again after a failure;
 * set it while sending to prevent a second request.
 ********************************************************/
export interface IWizardFormProps extends
    ICommonsComponentProps,
    Pick<ILoaderProps, 'loading'>,
    Pick<IStepperProps, 'items' | 'clickable' | 'orientation' | 'showConnectors' | 'color' | 'size' | 'density'>,
    Pick<IFormProps, 'disabled' | 'readonly' | 'validateOn' | 'fastFail'> {
    /*********************************************************
     * modelValue
     *
     * @description
     * Values of all steps, merged into one object (`v-model`).
     ********************************************************/
    modelValue?: TWizardFormValues
    /*********************************************************
     * step
     *
     * @description
     * Index of the active step, starting at 0.
     ********************************************************/
    step?: number
}

/*********************************************************
 * IWizardFormEmits
 *
 * @description
 * `submit` fires once every step is valid.
 ********************************************************/
export interface IWizardFormEmits {
    /*********************************************************
     * update:modelValue
     *
     * @description
     * The bound value changed.
     ********************************************************/
    (e: 'update:modelValue', value: TWizardFormValues): void
    /*********************************************************
     * update:step
     *
     * @description
     * The current step changed.
     ********************************************************/
    (e: 'update:step', value: number): void
    /*********************************************************
     * submit
     *
     * @description
     * The wizard was submitted; carries its values.
     ********************************************************/
    (e: 'submit', value: TWizardFormValues): void
}

/*********************************************************
 * IWizardFormStepSlotProps
 *
 * @description
 * Scope of a `step-{index}` slot.
 ********************************************************/
export interface IWizardFormStepSlotProps {
    /*********************************************************
     * index
     *
     * @description
     * Index of the step.
     ********************************************************/
    index: number
    /*********************************************************
     * values
     *
     * @description
     * Current values of all steps.
     ********************************************************/
    values: TWizardFormValues
    /*********************************************************
     * update
     *
     * @description
     * Merges a patch into the values.
     ********************************************************/
    update: (patch: TWizardFormValues) => void
}

/*********************************************************
 * IWizardFormSlots
 *
 * @description
 * One slot per step, `step-0`, `step-1`... in the order of `items`.
 ********************************************************/
export interface IWizardFormSlots {
    [name: `step-${number}`]: ((props: IWizardFormStepSlotProps) => any) | undefined
}
