import type { IRadioProps } from '../../interfaces/Radio/radio.interface'
import OrigamRadioGroup from '../../components/Radio/OrigamRadioGroup.vue'

/*********************************************************
 * TOrigamRadioGroup
 *
 * @description
 * Instance type of `<OrigamRadioGroup>`, for typing a template ref.
 ********************************************************/
export type TOrigamRadioGroup = InstanceType<typeof OrigamRadioGroup>

/*********************************************************
 * TRadioGroupInheritedProps
 *
 * @description
 * Radio props that `<OrigamRadioGroup>` forwards to its radios, all optional.
 ********************************************************/
export type TRadioGroupInheritedProps = Partial<Omit<IRadioProps, 'trueValue' | 'falseValue' | 'activeClass' | 'hover' | 'hoverClass' | 'multiple'>>
