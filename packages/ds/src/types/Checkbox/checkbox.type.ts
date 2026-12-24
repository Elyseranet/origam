import type { IActiveProps } from '../../interfaces/Commons/active.interface'
import OrigamCheckbox from '../../components/Checkbox/OrigamCheckbox.vue'
import OrigamCheckboxGroup from '../../components/Checkbox/OrigamCheckboxGroup.vue'

export type TOrigamCheckbox = InstanceType<typeof OrigamCheckbox>

export type TOrigamCheckboxGroup = InstanceType<typeof OrigamCheckboxGroup>

/*********************************************************
 * Omitted props (#752)
 *
 * @description
 * `active` never had any effect on this component.
 ********************************************************/
export type TCheckboxActiveProps = Omit<IActiveProps, 'active'>
