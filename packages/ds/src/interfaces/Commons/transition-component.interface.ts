import type { ITransitionProps } from '../Transition/transition.interface'
import type { TTransitionProps } from '../../types/Transition/transition.type'

/*********************************************************
 * ITransitionComponentProps
 *
 * @description
 * The "does this component accept a `transition` override" mixin —
 * `transition?: boolean | string | TTransitionProps`. Consumed by
 * `<OrigamTransition>` itself AND, transversally, by Badge, BottomNav,
 * ColorPickerField, Counter, DatePickerField, Drawer, Img, Messages,
 * Overlay, Select, Snackbar, Tooltip, and Window — 13 families outside
 * Transition.
 *
 * @description
 * Issue #364 moved this out of `interfaces/Transition/transition.
 * interface.ts` into Commons: leaving it there would force every one
 * of those 13 unrelated families to reach into the Transition module
 * once #14/ADR-006 splits families into packages — exactly the
 * inter-family coupling the modularisation work is meant to remove.
 * `ITransitionProps` (the 14-way shared surface across the Transition
 * wrapper components themselves — Fade, SlideX/Y, ExpandX/Y,
 * ScaleRotate, TranslateScale, …) stays in the Transition family: that
 * sharing is intra-family and does not block the split.
 ********************************************************/
export interface ITransitionComponentProps {
    /*********************************************************
     * transition
     *
     * @description
     * Transition of the component: `false` disables it, a string names a CSS
     * transition, an object picks a component and its props.
     ********************************************************/
    transition?: boolean | string | TTransitionProps
}

/*********************************************************
 * ITransitionHostProps
 *
 * @description
 * Transition surface of `<OrigamTransition>`, which adds `disabled` to the
 * `transition` prop.
 *
 * @remarks
 * `disabled` is deliberately not on `ITransitionComponentProps`: components
 * accepting a `transition` override pass their own computed `disabled`, so
 * declaring the prop there would promise an effect that does not exist.
 ********************************************************/
export interface ITransitionHostProps extends ITransitionComponentProps {
    /*********************************************************
     * disabled
     *
     * @description
     * Turns the transition off.
     ********************************************************/
    disabled?: boolean
}

/*********************************************************
 * ITransitionDispatcherProps
 *
 * @description
 * Props of `<OrigamTransition>`: the transition settings plus the `name` and `mode`
 * passed to the wrapped transition.
 *
 * @remarks
 * Kept apart from `ITransitionHostProps`, which `OrigamOverlayScrim` also
 * extends and which would then declare two props it never reads.
 ********************************************************/
export interface ITransitionDispatcherProps extends ITransitionHostProps, Pick<ITransitionProps, 'name' | 'mode'> {}
