import type { IInputProps } from '../../interfaces/Input/input.interface'
import OrigamOtpInputField from '../../components/OtpInputField/OrigamOtpInputField.vue'

import { OTP_INPUT_FIELD_TYPE } from '../../enums/OtpInputField/otp-input-field.enum'

export type TOtpInputFieldType = `${OTP_INPUT_FIELD_TYPE}`

export type TOrigamOtpInputField = InstanceType<typeof OrigamOtpInputField>

/*********************************************************
 * Omitted props (#752)
 *
 * @description
 * `direction` and `hideSpinButtons` never had any effect on this component.
 ********************************************************/
export type TOtpInputFieldInputProps = Omit<IInputProps, 'fontFamily' | 'fontWeight' | 'lineHeight' | 'letterSpacing' | 'prependIcon' | 'appendIcon' | 'prependAvatar' | 'appendAvatar' | 'prependAriaLabel' | 'appendAriaLabel' | 'direction' | 'hideSpinButtons'>
