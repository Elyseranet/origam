import type {
    IAdjacentInnerEmits
} from '../Commons/adjacent.interface'
import type { IBorderProps } from '../Commons/border.interface'
import type { IColorProps } from '../Commons/color.interface'
import type { ICommonsComponentProps } from '../Commons/commons.interface'
import type { IDensityProps } from '../Commons/density.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type { IFocusEmits } from '../Commons/focus.interface'
import type {
    IFieldProps,
    IFieldSlots
} from '../Field/field.interface'
import type {
    IInputEmits,
    IInputProps,
    IInputSlots
} from '../Input/input.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'

import type {
    TMask,
    TTextFieldAutocapitalize,
    TTextFieldEnterKeyHint,
    TTextFieldInputMode,
    TTextFieldType
} from '../../types/TextField/text-field.type'

export interface ITextFieldProps extends ICommonsComponentProps, IColorProps, IDensityProps, IFieldProps, IInputProps, IPaddingProps, IMarginProps, IBorderProps, IRoundedProps, IElevationProps {
    /*********************************************************
     * autofocus
     *
     * @description
     * Focuses the input when it enters the viewport.
     ********************************************************/
    autofocus?: boolean
    /*********************************************************
     * counter
     *
     * @description
     * Shows a character counter. A number is the maximum and also adds a length
     * validation rule.
     ********************************************************/
    counter?: boolean | number | string
    /*********************************************************
     * counterValue
     *
     * @description
     * Value shown by the counter, or a function computing it from the model.
     * Defaults to the length of the text.
     ********************************************************/
    counterValue?: number | ((e: any) => number)
    /*********************************************************
     * placeholder
     *
     * @description
     * Native placeholder of the input.
     ********************************************************/
    placeholder?: string
    /*********************************************************
     * persistentPlaceholder
     *
     * @description
     * Keeps the field in its active state so the placeholder is always visible.
     ********************************************************/
    persistentPlaceholder?: boolean
    /*********************************************************
     * persistentCounter
     *
     * @description
     * Shows the counter even when the field is not focused.
     ********************************************************/
    persistentCounter?: boolean
    /*********************************************************
     * role
     *
     * @description
     * `role` attribute of the input.
     ********************************************************/
    role?: string
    /*********************************************************
     * type
     *
     * @description
     * Native input type. Defaults to `text`.
     ********************************************************/
    type?: TTextFieldType
    /*********************************************************
     * inputMode
     *
     * @description
     * `inputmode` attribute: the virtual keyboard to show.
     ********************************************************/
    inputMode?: TTextFieldInputMode
    /*********************************************************
     * pattern
     *
     * @description
     * Native `pattern` attribute.
     ********************************************************/
    pattern?: string
    /*********************************************************
     * maxlength
     *
     * @description
     * Native maximum length, also shown as the counter maximum.
     ********************************************************/
    maxlength?: number | string
    /*********************************************************
     * minlength
     *
     * @description
     * Native minimum length.
     ********************************************************/
    minlength?: number | string
    /*********************************************************
     * spellcheck
     *
     * @description
     * Native `spellcheck` attribute.
     ********************************************************/
    spellcheck?: boolean
    /*********************************************************
     * autocomplete
     *
     * @description
     * Native `autocomplete` string, such as `'off'` or `'email'`.
     *
     * @remarks
     * `autocomplete` is the native string; `ISelectProps` keeps its own
     * boolean (combobox mode) and omits this one. The HTML `size`
     * attribute is deliberately absent: it collides with the DS `size`
     * prop.
     ********************************************************/
    autocomplete?: string
    /*********************************************************
     * autocapitalize
     *
     * @description
     * Native `autocapitalize` attribute.
     ********************************************************/
    autocapitalize?: TTextFieldAutocapitalize
    /*********************************************************
     * enterkeyhint
     *
     * @description
     * Native `enterkeyhint` attribute: the label of the Enter key on virtual
     * keyboards.
     ********************************************************/
    enterkeyhint?: TTextFieldEnterKeyHint
    /*********************************************************
     * min
     *
     * @description
     * Native minimum value.
     ********************************************************/
    min?: number | string
    /*********************************************************
     * max
     *
     * @description
     * Native maximum value.
     ********************************************************/
    max?: number | string
    /*********************************************************
     * step
     *
     * @description
     * Native step.
     ********************************************************/
    step?: number | string
    /*********************************************************
     * list
     *
     * @description
     * Id of a `<datalist>` of suggestions.
     ********************************************************/
    list?: string
    /*********************************************************
     * multiple
     *
     * @description
     * Native `multiple` attribute.
     ********************************************************/
    multiple?: boolean
    /*********************************************************
     * accept
     *
     * @description
     * Native `accept` attribute.
     ********************************************************/
    accept?: string
    /*********************************************************
     * modelModifiers
     *
     * @description
     * Modifiers of `v-model`. A string keeps the caret position after each
     * keystroke on text-like types.
     ********************************************************/
    modelModifiers?: string | boolean
    /**
     * Mask spec — built-in preset key (`'phone:fr'`, …), a
     * raw pattern (`'(##) ###-####'`) or a full options object.
     * When set, `v-model` exposes the UNMASKED value; the DOM
     * input displays the formatted (masked) string.
     */
    mask?: TMask
}

/**
 * Aggregate emits for `<OrigamTextField>` — re-exports field/input lifecycle
 * events plus the click events on the control surface.
 *
 * ⛔ Extends `IFocusEmits` + `IAdjacentInnerEmits` DIRECTLY rather than the
 * full `IFieldEmits` — `<OrigamTextField>` calls its OWN `useStateFlag(props, {state: 'focus', source: 'focused'})`
 * (line ~253) and its OWN `useAdjacentInner(props)`, so `update:focused` /
 * `click:appendInner` / `click:prependInner` / `click:clear` are genuinely
 * emitted at THIS level. `IFieldEmits` also carries `IActiveEmits`
 * (`update:active`), deliberately excluded: the nested `<origam-field>`
 * lives inside a scoped-slot template (not this component's own root), so
 * Vue's automatic attrs-fallthrough never reaches it, and this component
 * computes its OWN `isActive` (`isActive || isDirty`, passed DOWN to
 * `<origam-field>` as a plain prop) rather than relaying the child's
 * internal toggle — no `@update:active` listener is wired on
 * `<origam-field>` anywhere in the template. Declaring it here promised an
 * event nobody ever fired (issue: guard `unemitted-declarations`,
 * `TextField:update:active`).
 */
export interface ITextFieldEmits extends IFocusEmits, IAdjacentInnerEmits, IInputEmits {
    /*********************************************************
     * click:control
     *
     * @description
     * The field control was clicked.
     ********************************************************/
    (e: 'click:control', value: MouseEvent): void
    /*********************************************************
     * mousedown:control
     *
     * @description
     * The mouse button was pressed on the field control.
     ********************************************************/
    (e: 'mousedown:control', value: MouseEvent): void
    /**
     * Emitted on every input/paste when a mask is active.
     * Carries the current validity status (pattern + validator).
     */
    (e: 'valid', value: boolean): void
    /**
     * Emitted when every consumer slot of the mask has been
     * filled. The unmasked value is provided for convenience.
     */
    (e: 'complete', value: { complete: boolean, unmasked: string }): void
}

/**
 * Slot signatures for `<OrigamTextField>`. Extends field and input slots with
 * the counter slot and the optional field override slot.
 */
export interface ITextFieldSlots extends IFieldSlots, Omit<IInputSlots, 'default'> {
    counter?: (data: { counter: string, max?: string | number, value: string | number }) => any
    field?: (data: { id: string, isDisabled: boolean, isDirty: boolean, isValid: boolean | undefined, isReadonly: boolean }) => any
}
