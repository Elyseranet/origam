import type OrigamWizardForm from '../../components/WizardForm/OrigamWizardForm.vue'

/*********************************************************
 * TOrigamWizardForm
 *
 * @description
 * Instance type of `<OrigamWizardForm>`, for typing a template ref.
 ********************************************************/
export type TOrigamWizardForm = InstanceType<typeof OrigamWizardForm>

/*********************************************************
 * TWizardFormValues
 *
 * @description
 * Aggregated values of every step of `<OrigamWizardForm>`, keyed by field name.
 ********************************************************/
export type TWizardFormValues = Record<string, any>
