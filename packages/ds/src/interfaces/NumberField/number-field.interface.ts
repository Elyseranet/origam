import type {
    IAdjacentInnerEmits
} from '../Commons/adjacent.interface'
import type { IFocusEmits } from '../Commons/focus.interface'
import type {
    IFieldProps,
    IFieldSlots
} from '../Commons/field.interface'
import type {
    IInputEmits,
    IInputProps,
    IInputSlots
} from '../Input/input.interface'
import type { IInputVariantProps } from '../Commons/variant.interface'
import type { TIcon } from '../../types/Icon/icon.type'

export interface INumberFieldProps extends IFieldProps, IInputProps, IInputVariantProps {
    autofocus?: boolean
    placeholder?: string
    persistentPlaceholder?: boolean
    /** ARIA role of the component. */
    role?: string
    /** Modifiers of the `v-model`. */
    modelModifiers?: string | boolean
    /** Applies the inset style to the control buttons. */
    inset?: boolean
    hideInput?: boolean
    modelValue?: number | null
    min?: number
    max?: number
    step?: number
    precision?: number
    incrementIcon?: TIcon
    decrementIcon?: TIcon
    holdDelay?: number
    holdRepeat?: number
    split?: boolean
    hideControls?: boolean
    /**
     * Bounds the value to `min`/`max` on blur and on write (default `true`).
     * `false` keeps an out-of-range value so validation can reject it.
     */
    clamp?: boolean
    compact?: boolean
    /*********************************************************
     * decrementAriaLabel / incrementAriaLabel
     *
     * @description
     * i18n keys for the compact-mode decrement / increment buttons'
     * `aria-label` (#459 — previously hardcoded "Decrement" / "Increment"
     * literals). Default to 'origam.number_field.aria_label.decrement' /
     * 'origam.number_field.aria_label.increment'.
     ********************************************************/
    decrementAriaLabel?: string
    /** Locale key of the accessible name of the increment button. */
    incrementAriaLabel?: string
}

/*********************************************************
 * INumberFieldEmits
 *
 * @description
 * ⛔ Extends `IFocusEmits` + `IAdjacentInnerEmits` directly rather than the
 * full `IFieldEmits` — `<OrigamNumberField>` calls its OWN `useStateFlag(props, {state: 'focus', source: 'focused'})`
 * and its OWN `useAdjacentInner(props)` / `useAdjacent(props)` (see the
 * component's "click:prepend / click:append relay" comment), so
 * `update:focused` / `click:appendInner` / `click:prependInner` are
 * genuinely emitted at THIS level. `IFieldEmits` also carries
 * `IActiveEmits` (`update:active`), deliberately excluded: NumberField
 * wraps `<origam-text-field>` (not `<origam-field>` directly) with no
 * `@update:active` listener anywhere in the template — declaring it here
 * promised an event nobody ever fired (issue: guard
 * `unemitted-declarations`, `NumberField:update:active`).
 ********************************************************/
export interface INumberFieldEmits extends IFocusEmits, IAdjacentInnerEmits, IInputEmits {
    /** The field control was clicked. */
    (e: 'click:control', domEvent: MouseEvent): void
    /** The mouse button was pressed on the field control. */
    (e: 'mousedown:control', domEvent: MouseEvent): void
    /** The clear button was clicked. */
    (e: 'click:clear', domEvent: MouseEvent): void
    /** Fired after each increment step, carrying the new value. */
    (e: 'increment', value: number | null): void
    /** Fired after each decrement step, carrying the new value. */
    (e: 'decrement', value: number | null): void
}

/*********************************************************
 * INumberFieldSlots
 *
 * @description
 * Slots of `<OrigamNumberField>`: those of the field and of the input.
 ********************************************************/
export interface INumberFieldSlots extends IFieldSlots, Omit<IInputSlots, 'default'> {
    /** Replaces the input of the field. */
    field?: (data: { id: string, isDisabled: boolean, isDirty: boolean, isValid: boolean | undefined, isReadonly: boolean }) => any
    /** Replaces the increment control. */
    increment?: (data: { canIncrease: boolean, onControlClick: () => void, onUpControlMousedown: () => void, onControlMouseup: () => void }) => any
    /** Replaces the decrement control. */
    decrement?: (data: { canDecrease: boolean, onControlClick: () => void, onDownControlMousedown: () => void, onControlMouseup: () => void }) => any
}
