import type { IActiveProps } from '../../interfaces/Commons/active.interface'
import OrigamRadio from '../../components/Radio/OrigamRadio.vue'

export type TOrigamRadio = InstanceType<typeof OrigamRadio>

/*********************************************************
 * Omitted props (#752)
 *
 * @description
 * `active` never had any effect on this component.
 ********************************************************/
export type TRadioActiveProps = Omit<IActiveProps, 'active'>
