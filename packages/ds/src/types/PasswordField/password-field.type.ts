import type { ITextFieldProps } from '../../interfaces/TextField/text-field.interface'
import OrigamPasswordField from '../../components/PasswordField/OrigamPasswordField.vue'
import { PASSWORD_STRENGTH_LEVEL } from '../../enums/PasswordField/password-field.enum'

/*********************************************************
 * TOrigamPasswordField
 *
 * @description
 * Instance type of `<OrigamPasswordField>`, for typing a template ref.
 ********************************************************/
export type TOrigamPasswordField = InstanceType<typeof OrigamPasswordField>


/*********************************************************
 * TPasswordStrengthLevel
 *
 * @description
 * Password strength level: weak, fair, good or strong.
 ********************************************************/
export type TPasswordStrengthLevel = `${PASSWORD_STRENGTH_LEVEL}`

/*********************************************************
 * TPasswordStrengthScore
 *
 * @description
 * Password strength score from 0 to 4: the number of filled segments of the
 * strength bar.
 ********************************************************/
export type TPasswordStrengthScore = 0 | 1 | 2 | 3 | 4

/*********************************************************
 * TPasswordFieldTextFieldProps
 *
 * @description
 * Text field props accepted by the password field.
 ********************************************************/
export type TPasswordFieldTextFieldProps = Omit<ITextFieldProps, 'min' | 'max' | 'step' | 'list' | 'multiple' | 'accept' | 'mask' | 'modelModifiers'>
