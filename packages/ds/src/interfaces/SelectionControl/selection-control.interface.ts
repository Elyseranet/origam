import type {
    IBgColorProps,
    IColorProps
} from '../Commons/color.interface'
import type { IBorderProps } from '../Commons/border.interface'
import type {
    ICommonsComponentEmits,
    ICommonsComponentProps
} from '../Commons/commons.interface'
import type { IDensityProps } from '../Commons/density.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type { IHoverProps } from '../Commons/hover.interface'
import type { IRippleProps } from "../Commons/ripple.interface";
import type { IRoundedProps } from '../Commons/rounded.interface'
import type { ITypographyProps } from '../Commons/typography.interface'
import type { TColor } from '../../types/Commons/color.type'
import type { TIcon } from '../../types/Icon/icon.type'

/**
 * `border` / `rounded` / `elevation` (props-first, issue #241) — declared
 * here so `OrigamSelectionControl` (the element that owns the visible
 * state-layer box behind the Checkbox/Radio glyph) can consume them via
 * the standard `useBorder` / `useRounded` / `useElevation` composables,
 * mirroring the `ISwitchTrackProps` pattern (the track owns the surface,
 * not the outer `OrigamSwitch`). `ICheckboxBtnProps` / `IRadioBtnProps`
 * extend this interface, so `OrigamCheckbox(Btn)` / `OrigamRadio(Btn)`
 * forward these values down automatically through `filterProps` without
 * any additional wiring.
 */
export interface ISelectionControlProps extends ICommonsComponentProps, IColorProps, IBgColorProps, IHoverProps, IDensityProps, IBorderProps, IRoundedProps, IElevationProps, IRippleProps, Pick<ITypographyProps, 'fontWeight'> {
    /** Text of the label. */
    label?: string
    /** Value of the model when checked. */
    trueValue?: any
    /** Value of the model when unchecked. */
    falseValue?: any
    /** Value of the control, used to check it against the model. */
    value?: any
    /** Marks the input as required. */
    required?: boolean
    /** Disables the control. */
    disabled?: boolean
    /** Puts the control in the error state. */
    error?: string | boolean
    /** `name` attribute of the input. */
    name?: string
    /** Prevents the value from being changed. */
    readonly?: boolean
    /** `type` attribute of the input, such as `checkbox` or `radio`. */
    type?: string
    /** Bound value (`v-model`). */
    modelValue?: any
    /** Function that tells whether two values are equal. */
    valueComparator?: (a: any, b: any) => boolean
    /** Icon shown when unchecked. */
    falseIcon?: TIcon
    /** Icon shown when checked. */
    trueIcon?: TIcon
    /** Binds the model as a list of values. */
    multiple?: boolean
    /** Lays the control out inline. */
    inline?: boolean
}

export interface ISelectionControlEmits extends ICommonsComponentEmits {
    /** The label was clicked. */
    (e: 'click:label', domEvent: MouseEvent): void
}

export interface ISelectionControlSlots {
    default?: (data: { model: any, color?: TColor, bgColor?: TColor, icon?: TIcon, props: any }) => any
    label?: (data: { text?: string, color?: TColor, props: any }) => any
    input?: (data: { model: any, color?: TColor, bgColor?: TColor, icon?: TIcon, props: any, textColorStyles?: any, backgroundColorStyles?: any }) => any
}
