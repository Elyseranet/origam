import type { IActiveProps } from '../../interfaces/Commons/active.interface'
import type { IControlLoaderProps } from '../../interfaces/Commons/loader.interface'
import OrigamSwitch from '../../components/Switch/OrigamSwitch.vue'

export type TOrigamSwitch = InstanceType<typeof OrigamSwitch>

/*********************************************************
 * Omitted props (#752)
 *
 * @description
 * `active` and `tag` never had any effect on this component.
 ********************************************************/
export type TSwitchActiveProps = Omit<IActiveProps, 'active'>

export type TSwitchLoaderProps = Omit<IControlLoaderProps, 'tag'>
