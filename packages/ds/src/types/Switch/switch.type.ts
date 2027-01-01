import type { IActiveProps } from '../../interfaces/Commons/active.interface'
import type { IControlLoaderProps } from '../../interfaces/Commons/loader.interface'
import OrigamSwitch from '../../components/Switch/OrigamSwitch.vue'

/*********************************************************
 * TOrigamSwitch
 *
 * @description
 * Instance type of `<OrigamSwitch>`, for typing a template ref.
 ********************************************************/
export type TOrigamSwitch = InstanceType<typeof OrigamSwitch>

/*********************************************************
 * TSwitchActiveProps
 *
 * @description
 * Active-state props accepted by the switch.
 ********************************************************/
export type TSwitchActiveProps = Omit<IActiveProps, 'active'>

/*********************************************************
 * TSwitchLoaderProps
 *
 * @description
 * Loading props accepted by the switch.
 ********************************************************/
export type TSwitchLoaderProps = Omit<IControlLoaderProps, 'tag'>
