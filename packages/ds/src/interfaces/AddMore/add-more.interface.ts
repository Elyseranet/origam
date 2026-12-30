import type { ICommonsComponentEmits, ICommonsComponentProps } from '../Commons/commons.interface'
import type { IFormProps } from '../Form/form.interface'

/*********************************************************
 * IAddMoreProps
 *
 * @description
 * `modelValue` — one entry per occurrence.
 * `min` / `max` — bounds on the number of occurrences. Below `min` the model is filled
 * with `itemFactory()`; above `max` nothing is truncated, adding is just disabled.
 * `itemLabel` — noun used to name each group (`Address` gives `Address 2`).
 ********************************************************/
export interface IAddMoreProps extends ICommonsComponentProps, Pick<IFormProps, 'disabled' | 'readonly'> {
    modelValue?: Array<unknown>
    min?: number
    max?: number
    addLabel?: string
    removeLabel?: string
    itemLabel?: string
    itemFactory?: () => unknown
}

export interface IAddMoreEmits extends ICommonsComponentEmits {}

export interface IAddMoreSlots {
    default?: (data: {
        index: number
        item: unknown
        remove: () => void
        update: (value: unknown) => void
        disabled: boolean
        readonly: boolean
    }) => any
    actions?: (data: { add: () => void, canAdd: boolean }) => any
    'item-actions'?: (data: { index: number, remove: () => void, canRemove: boolean }) => any
}
