import type { IActiveProps } from '../../interfaces/Commons/active.interface'
import OrigamRadio from '../../components/Radio/OrigamRadio.vue'

/*********************************************************
 * TOrigamRadio
 *
 * @description
 * Instance type of `<OrigamRadio>`, for typing a template ref.
 ********************************************************/
export type TOrigamRadio = InstanceType<typeof OrigamRadio>

/*********************************************************
 * TRadioActiveProps
 *
 * @description
 * Active-state props of a radio, without `active`.
 ********************************************************/
export type TRadioActiveProps = Omit<IActiveProps, 'active'>
