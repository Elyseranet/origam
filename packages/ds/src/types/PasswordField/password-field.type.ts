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
 *
 * @remarks
 * Also the CSS modifier of the bar segments
 * (`origam-password-field__strength-segment--{level}`) and the key of the
 * `--origam-password-field__strength---bg-{level}` token.
 ********************************************************/
export type TPasswordStrengthLevel = `${PASSWORD_STRENGTH_LEVEL}`

/*********************************************************
 * TPasswordStrengthScore
 *
 * @description
 * Password strength score from 0 to 4: the number of filled segments of the
 * strength bar.
 ********************************************************/
export type TPasswordStrengthScore =
    /*********************************************************
     * 0
     *
     * @description
     * Score 0, rated weak.
     ********************************************************/
    0 |
    /*********************************************************
     * 1
     *
     * @description
     * Score 1, rated weak.
     ********************************************************/
    1 |
    /*********************************************************
     * 2
     *
     * @description
     * Score 2, rated fair.
     ********************************************************/
    2 |
    /*********************************************************
     * 3
     *
     * @description
     * Score 3, rated good.
     ********************************************************/
    3 |
    /*********************************************************
     * 4
     *
     * @description
     * Score 4, rated strong.
     ********************************************************/
    4

/*********************************************************
 * TPasswordFieldTextFieldProps
 *
 * @description
 * Text field props accepted by the password field.
 *
 * @remarks
 * The omitted keys never had any effect on this component.
 ********************************************************/
export type TPasswordFieldTextFieldProps = Omit<ITextFieldProps, 'min' | 'max' | 'step' | 'list' | 'multiple' | 'accept' | 'mask' | 'modelModifiers'>
