import type { IFieldProps } from '../../interfaces/Commons/field.interface'
import type { IInputProps } from '../../interfaces/Input/input.interface'
import type { TEXTAREA_MODE, TEXTAREA_OUTPUT } from '../../enums/TextareaField/textarea-field.enum'
import OrigamTextareaField from '../../components/TextareaField/OrigamTextareaField.vue'

/*********************************************************
 * TOrigamTextareaField
 *
 * @description
 * Instance type of `<OrigamTextareaField>`, for typing a template ref.
 ********************************************************/
export type TOrigamTextareaField = InstanceType<typeof OrigamTextareaField>


export type TTextareaMode = `${TEXTAREA_MODE}`

export type TTextareaOutput = `${TEXTAREA_OUTPUT}`

/*********************************************************
 * TTextareaFieldFieldProps
 *
 * @description
 * Field props accepted by the textarea field.
 ********************************************************/
export type TTextareaFieldFieldProps = Omit<IFieldProps, 'centerAffix'>

/*********************************************************
 * TTextareaFieldInputProps
 *
 * @description
 * Input props accepted by the textarea field.
 ********************************************************/
export type TTextareaFieldInputProps = Omit<IInputProps, 'centerAffix'>
