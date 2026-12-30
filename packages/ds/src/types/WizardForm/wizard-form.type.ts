import type OrigamWizardForm from '../../components/WizardForm/OrigamWizardForm.vue'

export type TOrigamWizardForm = InstanceType<typeof OrigamWizardForm>

/*********************************************************
 * TWizardFormValues
 *
 * @description
 * Aggregated values of every step of `<OrigamWizardForm>`, keyed by field name.
 ********************************************************/
export type TWizardFormValues = Record<string, any>
