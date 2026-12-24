import type { IFieldProps } from '../../interfaces/Field/field.interface'
import type { IInputProps } from '../../interfaces/Input/input.interface'
import type { TEXTAREA_MODE, TEXTAREA_OUTPUT } from '../../enums/TextareaField/textarea-field.enum'
import OrigamTextareaField from '../../components/TextareaField/OrigamTextareaField.vue'

export type TOrigamTextareaField = InstanceType<typeof OrigamTextareaField>


export type TTextareaMode = `${TEXTAREA_MODE}`

export type TTextareaOutput = `${TEXTAREA_OUTPUT}`

/*********************************************************
 * Omitted props (#752)
 *
 * @description
 * `centerAffix` (computed from the row count) never had any effect on this component.
 ********************************************************/
export type TTextareaFieldFieldProps = Omit<IFieldProps, 'centerAffix'>

export type TTextareaFieldInputProps = Omit<IInputProps, 'centerAffix'>
