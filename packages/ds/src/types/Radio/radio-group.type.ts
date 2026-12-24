import type { IRadioProps } from '../../interfaces/Radio/radio.interface'
import OrigamRadioGroup from '../../components/Radio/OrigamRadioGroup.vue'

export type TOrigamRadioGroup = InstanceType<typeof OrigamRadioGroup>

/*********************************************************
 * Omitted props (#752)
 *
 * @description
 * The omitted keys never had any effect on this component.
 ********************************************************/
export type TRadioGroupInheritedProps = Partial<Omit<IRadioProps, 'trueValue' | 'falseValue' | 'activeClass' | 'hover' | 'hoverClass' | 'multiple'>>
