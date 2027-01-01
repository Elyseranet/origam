import type { ICheckboxProps } from '../../interfaces/Checkbox/checkbox.interface'

/*********************************************************
 * TCheckboxGroupInheritedProps
 *
 * @description
 * Checkbox props that `<OrigamCheckboxGroup>` forwards to its checkboxes, all
 * optional.
 ********************************************************/
export type TCheckboxGroupInheritedProps = Partial<Omit<ICheckboxProps, 'trueValue' | 'falseValue' | 'activeClass' | 'hover' | 'hoverClass' | 'indeterminate'>>
