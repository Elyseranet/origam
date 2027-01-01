import type { IInputProps } from '../../interfaces/Input/input.interface'
import OrigamOtpInputField from '../../components/OtpInputField/OrigamOtpInputField.vue'

import { OTP_INPUT_FIELD_TYPE } from '../../enums/OtpInputField/otp-input-field.enum'

/*********************************************************
 * TOtpInputFieldType
 *
 * @description
 * Input type of the OTP field: text, number or password.
 ********************************************************/
export type TOtpInputFieldType = `${OTP_INPUT_FIELD_TYPE}`

/*********************************************************
 * TOrigamOtpInputField
 *
 * @description
 * Instance type of `<OrigamOtpInputField>`, for typing a template ref.
 ********************************************************/
export type TOrigamOtpInputField = InstanceType<typeof OrigamOtpInputField>

/*********************************************************
 * TOtpInputFieldInputProps
 *
 * @description
 * Input props accepted by the OTP field.
 ********************************************************/
export type TOtpInputFieldInputProps = Omit<IInputProps, 'fontFamily' | 'fontWeight' | 'lineHeight' | 'letterSpacing' | 'prependIcon' | 'appendIcon' | 'prependAvatar' | 'appendAvatar' | 'prependAriaLabel' | 'appendAriaLabel' | 'direction' | 'hideSpinButtons'>
