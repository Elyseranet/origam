import type { ICommonsComponentEmits, ICommonsComponentProps } from '../Commons/commons.interface'
import type { IFormProps } from '../Commons/form.interface'

/*********************************************************
 * IAddMoreProps
 *
 * @description
 * Props of `<OrigamAddMore>`, a list of repeated field groups that the user can add to
 * and remove from, between `min` and `max` occurrences.
 ********************************************************/
export interface IAddMoreProps extends ICommonsComponentProps, Pick<IFormProps, 'disabled' | 'readonly'> {
    /** One entry per occurrence. */
    modelValue?: Array<unknown>
    /** Minimum number of occurrences. The model is filled up to it with new items. */
    min?: number
    /**
     * Maximum number of occurrences. Adding is disabled once reached; extra entries
     * are kept.
     */
    max?: number
    /** Text of the add button. Defaults to a localised label. */
    addLabel?: string
    /** Text of the remove buttons. Defaults to a localised label. */
    removeLabel?: string
    /** Noun used to name each group: `Address` gives `Address 2`. */
    itemLabel?: string
    /** Returns the value of a new occurrence. Without it, an empty object is added. */
    itemFactory?: () => unknown
}

/*********************************************************
 * IAddMoreEmits
 *
 * @description
 * Events of `<OrigamAddMore>`.
 ********************************************************/
export interface IAddMoreEmits extends ICommonsComponentEmits {}

/*********************************************************
 * IAddMoreSlots
 *
 * @description
 * Slots of `<OrigamAddMore>`.
 ********************************************************/
export interface IAddMoreSlots {
    /**
     * Fields of one occurrence. Receives its index and value, `remove` and `update`
     * functions, and the `disabled` and `readonly` states.
     */
    default?: (data: {
        index: number
        item: unknown
        remove: () => void
        update: (value: unknown) => void
        disabled: boolean
        readonly: boolean
    }) => any
    /** Replaces the add button. Receives `add` and `canAdd`. */
    actions?: (data: { add: () => void, canAdd: boolean }) => any
    /**
     * Replaces the remove button of one occurrence. Receives its index, `remove` and
     * `canRemove`.
     */
    'item-actions'?: (data: { index: number, remove: () => void, canRemove: boolean }) => any
}
