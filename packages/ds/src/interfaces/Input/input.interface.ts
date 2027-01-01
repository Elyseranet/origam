import type {
    IAdjacentEmits,
    IAdjacentProps,
    IAdjacentSlots
} from '../Commons/adjacent.interface'
import type { IBorderProps } from '../Commons/border.interface'
import type {
    IBgColorProps,
    IColorProps
} from '../Commons/color.interface'
import type {
    ICommonsComponentEmits,
    ICommonsComponentProps
} from '../Commons/commons.interface'
import type { IDensityProps } from '../Commons/density.interface'
import type { IDimensionProps } from '../Commons/dimension.interface'
import type { IDirectionProps } from '../Commons/direction.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'
import type { ISizeProps } from '../Commons/size.interface'
import type { ITypographyProps } from '../Commons/typography.interface'
import type { IValidationProps } from '../Commons/validation.interface'

export interface IInputProps extends ICommonsComponentProps, IDensityProps, IPaddingProps, IMarginProps, IRoundedProps, IColorProps, IBgColorProps, IBorderProps, IElevationProps, IDimensionProps, IDirectionProps, IValidationProps, IAdjacentProps, ISizeProps, Pick<ITypographyProps, 'fontSize' | 'fontWeight' | 'lineHeight'> {
    /*****************************************************
     * centerAffix
     *
     * @description
     * Vertically centers the prepend and append content (default `true`).
     ****************************************************/
    centerAffix?: boolean
    /*****************************************************
     * hideDetails
     *
     * @description
     * Hides the messages area; `auto` shows it only when there is something to
     * display.
     ****************************************************/
    hideDetails?: boolean | string
    /*****************************************************
     * hideSpinButtons
     *
     * @description
     * Hides the native spin buttons of number inputs.
     ****************************************************/
    hideSpinButtons?: boolean
    /*****************************************************
     * hint
     *
     * @description
     * Help text shown while the field is focused.
     ****************************************************/
    hint?: string
    /*****************************************************
     * persistentHint
     *
     * @description
     * Shows the hint even without focus.
     ****************************************************/
    persistentHint?: boolean
    /*****************************************************
     * messages
     *
     * @description
     * Messages shown below the field when there is no error or hint.
     ****************************************************/
    messages?: Array<string> | string
}

/*********************************************************
 * IInputEmits
 *
 * @description
 * Aggregate emits for `<OrigamInput>` — re-exports the v-model echo (via
 * `useValidation` → `useVModel`) and the outer prepend/append clicks (via
 * `useAdjacent`, both real `vm.emit` calls).
 * @description
 * ⛔ Does NOT extend `IFocusEmits` (`update:focused`). `<OrigamInput>`
 * reads a `focused` value purely to decide whether to show `hint` (line
 * `props.hint && (props.persistentHint || props.focused)`) — it never
 * calls `useStateFlag('focus')`, `useVModel(props, 'focused')`, or any `emit(...)`, so
 * `update:focused` was declared and never fired (issue: guard
 * `unemitted-declarations`, `Input:update:focused`). The wrappers that
 * actually own focus (TextField, NumberField, PasswordField,
 * TextareaField, FileField, OtpInputField, Select) each call `useStateFlag('focus')`
 * or `useStateFlag`/`useVModel` at THEIR OWN level and declare
 * `update:focused` there directly — they don't depend on this interface
 * for it.
 ********************************************************/
export interface IInputEmits extends ICommonsComponentEmits, IAdjacentEmits {
}

/**
 * Slot signatures for `<OrigamInput>`. The `default` slot exposes the
 * input control's identity + state so downstream components can wire up
 * their native element with the right ARIA / event handlers.
 */
export interface IInputSlots extends IAdjacentSlots {
    default?: (data: {
        id: string
        messagesId: string
        isDisabled: boolean
        isDirty: boolean
        isValid: boolean | undefined
        isReadonly: boolean
    }) => any
    /*****************************************************
     * messages
     *
     * @description
     * Replaces the messages block; receives `hasMessages` and `messages`.
     ****************************************************/
    messages?: (data: { hasMessages: boolean, messages: Array<string> | Record<string, string> }) => any
    /*****************************************************
     * message
     *
     * @description
     * Renders each message.
     ****************************************************/
    message?: (message: any) => any
    /*****************************************************
     * details
     *
     * @description
     * Extra content in the details area below the field.
     ****************************************************/
    details?: (props: any) => any
}
