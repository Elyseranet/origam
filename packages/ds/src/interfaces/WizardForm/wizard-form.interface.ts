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
 * `loading` marks the submission as in flight (the parent's server call).
 ********************************************************/
export interface IWizardFormProps extends
    ICommonsComponentProps,
    Pick<ILoaderProps, 'loading'>,
    Pick<IStepperProps, 'items' | 'clickable' | 'orientation' | 'showConnectors' | 'color' | 'size' | 'density'>,
    Pick<IFormProps, 'disabled' | 'readonly' | 'validateOn' | 'fastFail'> {
    modelValue?: TWizardFormValues
    step?: number
}

/*********************************************************
 * IWizardFormEmits
 *
 * @description
 * `submit` fires once every step is valid.
 ********************************************************/
export interface IWizardFormEmits {
    (e: 'update:modelValue', value: TWizardFormValues): void
    (e: 'update:step', value: number): void
    (e: 'submit', value: TWizardFormValues): void
}

export interface IWizardFormStepSlotProps {
    index: number
    values: TWizardFormValues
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
