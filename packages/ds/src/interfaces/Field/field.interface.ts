import type {
    IActiveEmits,
    IActiveProps
} from '../Commons/active.interface'
import type {
    IAdjacentInnerEmits,
    IAdjacentInnerProps,
    IAdjacentInnerSlots
} from '../Commons/adjacent.interface'
import type { IBorderProps } from '../Commons/border.interface'
import type {
    IBgColorProps,
    IColorProps
} from '../Commons/color.interface'
import type { ICommonsComponentProps } from '../Commons/commons.interface'
import type { IDensityProps } from '../Commons/density.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type {
    IFocusEmits,
    IFocusProps
} from '../Commons/focus.interface'
import type { ILabelProps } from '../Label/label.interface'
import type { IControlLoaderProps } from '../Commons/loader.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'
import type { ISizeProps } from '../Commons/size.interface'
import type { ITypographyProps } from '../Commons/typography.interface'
import type { IInputVariantProps } from '../Commons/variant.interface'

/*********************************************************
 * IFieldProps
 *
 * @description
 * `IBorderProps` (issue #726) — the field owns the NOTCHED outline
 * (`__outline--start` / `--notch` / `--end`), so the `border` surface has to
 * be declared HERE, not only on `IInputProps`.
 *
 * @description
 * Before #726 `border` existed solely on the OUTER `OrigamInput` wrapper,
 * which has no notch: the line it painted ran straight through the floating
 * label (measured: label box `[-7, 11]`, input border band `[0, 2]` — a 2 px
 * strike through an 18 px label).
 *
 * @description
 * `OrigamField` now maps the resolved width / style / colour onto the
 * `--origam-field---border-*` token channel the three outline legs already
 * read, so the notch keeps opening under `--active` / `--focused`.
 ********************************************************/
export interface IFieldProps extends ICommonsComponentProps, IControlLoaderProps, IColorProps, IBgColorProps, IAdjacentInnerProps, IBorderProps, IFocusProps, IDensityProps, ILabelProps, IActiveProps, IInputVariantProps, IRoundedProps, IElevationProps, ISizeProps, Pick<ITypographyProps, 'fontSize' | 'fontWeight' | 'lineHeight' | 'letterSpacing'> {
    /*****************************************************
     * centerAffix
     *
     * @description
     * Vertically centers the inner icons and clear button, and the resting label
     * (default `true`).
     ****************************************************/
    centerAffix?: boolean
    /*****************************************************
     * dirty
     *
     * @description
     * Marks the field as holding a value: it turns active and the clear button
     * becomes available.
     ****************************************************/
    dirty?: boolean
    disabled?: boolean
    /*****************************************************
     * error
     *
     * @description
     * Puts the field in error state; a string is also used as the message by
     * fields that display it.
     ****************************************************/
    error?: string | boolean
    /*****************************************************
     * inline
     *
     * @description
     * Borderless compact style: hides the outline and the label.
     ****************************************************/
    inline?: boolean
    label?: string
    /*****************************************************
     * prefix
     *
     * @description
     * Text shown before the input value.
     ****************************************************/
    prefix?: string
    /*****************************************************
     * suffix
     *
     * @description
     * Text shown after the input value.
     ****************************************************/
    suffix?: string
    /*****************************************************
     * persistentClear
     *
     * @description
     * Keeps the clear button visible when the field is not focused.
     ****************************************************/
    persistentClear?: boolean
    /*****************************************************
     * singleLine
     *
     * @description
     * Disables the floating label.
     ****************************************************/
    singleLine?: boolean
    /*****************************************************
     * required
     *
     * @description
     * Sets `aria-required` on the input.
     ****************************************************/
    required?: boolean
}

/*********************************************************
 * IFieldEmits
 *
 * @description
 * Aggregate of every emit `<OrigamField>` itself actually relays: focus
 * (`useStateFlag('focus')`), the inner adjacent clicks (`useAdjacentInner` — real
 * `vm.emit` calls, see `adjacentInner.composable.ts`), and the activation
 * lifecycle (`useStateFlag(props, {state: 'active'})` → `useVModel` →
 * `vm.emit('update:active', …)`, verified by mounting `<OrigamField>` and
 * toggling focus — see `packages/tests/TU/components/Field/`).
 * @description
 * ⛔ Does NOT extend `ICommonsComponentEmits` (`update:modelValue`).
 * `<OrigamField>` is pure chrome around a consumer-supplied control (the
 * `default` slot) — it never reads or writes a `modelValue` of its own, so
 * declaring that emit only ever stripped a real `@update:modelValue`
 * listener from `$attrs` without anyone ever firing it back (issue: guard
 * `unemitted-declarations`, `Field:update:modelValue`).
 * @description
 * ⚠️ Downstream wrappers (TextField, NumberField, PasswordField,
 * TextareaField, FileField, OtpInputField) do NOT `extends IFieldEmits`
 * wholesale — each nests `<origam-field>` inside a scoped-slot template
 * (not its own component root), so Vue's automatic attrs-fallthrough never
 * reaches it, AND none of them relay `<origam-field>`'s own
 * `update:active` upward (each computes its OWN, slightly different
 * `isActive` locally instead). Inheriting `IActiveEmits` there would
 * declare an emit nobody fires — they extend `IFocusEmits` +
 * `IAdjacentInnerEmits` directly instead. See each file's own comment.
 ********************************************************/
export interface IFieldEmits extends IFocusEmits, IAdjacentInnerEmits, IActiveEmits {
}

/**
 * Default slot props passed to the `<OrigamField>` default slot —
 * downstream input components destructure these to wire up their native
 * `<input>` element.
 */
export interface IFieldDefaultSlotProps {
    id: string
    /*********************************************************
     * aria-describedby
     *
     * @description
     * Id of the element that describes the input.
     ********************************************************/
    'aria-describedby': string
    isActive: boolean
    isFocused: boolean | undefined
    ref: HTMLElement | undefined
    onBlur: () => void
    onFocus: () => void
}

/** Slot signatures for `<OrigamField>` (default + label/prefix/suffix). */
export interface IFieldSlots extends IAdjacentInnerSlots {
    /*********************************************************
     * default
     *
     * @description
     * Content of the field control; receives the field state and the class to
     * put on the control.
     ********************************************************/
    default?: (props: { class?: string | Array<string> } & IFieldDefaultSlotProps) => any
    /*****************************************************
     * loader
     *
     * @description
     * Replaces the loading indicator of the field.
     ****************************************************/
    loader?: () => any
    /*****************************************************
     * label
     *
     * @description
     * Replaces the label; receives the label props.
     ****************************************************/
    label?: (props: ILabelProps) => any
    /*****************************************************
     * floatingLabel
     *
     * @description
     * Replaces the floating label; receives the label props.
     ****************************************************/
    floatingLabel?: (props: ILabelProps) => any
    /*****************************************************
     * prefix
     *
     * @description
     * Replaces the prefix text.
     ****************************************************/
    prefix?: () => any
    /*****************************************************
     * suffix
     *
     * @description
     * Replaces the suffix text.
     ****************************************************/
    suffix?: () => any
}
