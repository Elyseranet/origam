import type { IActiveProps } from '../../interfaces/Commons/active.interface'
import OrigamCheckbox from '../../components/Checkbox/OrigamCheckbox.vue'
import OrigamCheckboxGroup from '../../components/Checkbox/OrigamCheckboxGroup.vue'

/*********************************************************
 * TOrigamCheckbox
 *
 * @description
 * Instance type of `<OrigamCheckbox>`, for typing a template ref.
 ********************************************************/
export type TOrigamCheckbox = InstanceType<typeof OrigamCheckbox>

/*********************************************************
 * TOrigamCheckboxGroup
 *
 * @description
 * Instance type of `<OrigamCheckboxGroup>`, for typing a template ref.
 ********************************************************/
export type TOrigamCheckboxGroup = InstanceType<typeof OrigamCheckboxGroup>

/*********************************************************
 * TCheckboxActiveProps
 *
 * @description
 * Active-state props of a checkbox, without `active`.
 ********************************************************/
export type TCheckboxActiveProps = Omit<IActiveProps, 'active'>
