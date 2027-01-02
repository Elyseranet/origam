import type { ICheckboxProps } from '../../interfaces/Checkbox/checkbox.interface'
import OrigamCheckboxGroup from '../../components/Checkbox/OrigamCheckboxGroup.vue'

/*********************************************************
 * TCheckboxGroupInheritedProps
 *
 * @description
 * Checkbox props that `<OrigamCheckboxGroup>` forwards to its checkboxes, all
 * optional.
 ********************************************************/
export type TCheckboxGroupInheritedProps = Partial<Omit<ICheckboxProps, 'trueValue' | 'falseValue' | 'activeClass' | 'hover' | 'hoverClass' | 'indeterminate'>>

/*********************************************************
 * TOrigamCheckboxGroup
 *
 * @description
 * Instance type of `<OrigamCheckboxGroup>`, for typing a template ref.
 ********************************************************/
export type TOrigamCheckboxGroup = InstanceType<typeof OrigamCheckboxGroup>
