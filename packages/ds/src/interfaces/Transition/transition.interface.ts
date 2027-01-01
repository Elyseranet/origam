import type { TTransitionMode } from '../../types/Transition/transition.type'

/*********************************************************
 * ITransitionProps
 *
 * @description
 * Props shared by the `<Origam*>` transition components.
 *
 * @remarks
 * Only the CSS class differs between the wrappers, hence one shared
 * interface rather than one empty `extends` per component. The "accepts a
 * `transition` prop" mixin is `ITransitionComponentProps`, in `Commons/`.
 ********************************************************/
export interface ITransitionProps {
    /*********************************************************
     * mode
     *
     * @description
     * Vue transition mode (`in-out`, `out-in`); ignored with `group`.
     ********************************************************/
    mode?: TTransitionMode
    /*********************************************************
     * disabled
     *
     * @description
     * Turns the transition off.
     ********************************************************/
    disabled?: boolean
    /*********************************************************
     * name
     *
     * @description
     * Name of the Vue transition, which prefixes its CSS classes.
     ********************************************************/
    name?: string
    /*********************************************************
     * group
     *
     * @description
     * Renders a `<TransitionGroup>` to animate a list.
     ********************************************************/
    group?: boolean
    /*********************************************************
     * hideOnLeave
     *
     * @description
     * Hides the element as soon as it starts leaving.
     ********************************************************/
    hideOnLeave?: boolean
    /*********************************************************
     * leaveAbsolute
     *
     * @description
     * Takes the leaving element out of the flow, keeping its position and size,
     * so the others can move at once.
     ********************************************************/
    leaveAbsolute?: boolean
    /*********************************************************
     * origin
     *
     * @description
     * CSS `transform-origin` applied to the element when it enters.
     ********************************************************/
    origin?: string
}

/*********************************************************
 * ITransitionTranslateScaleProps
 *
 * @description
 * Transition props supported by `<OrigamTranslateScale>`: no `group`,
 * `mode`, `hideOnLeave` or `leaveAbsolute`.
 *
 * @remarks
 * It calls neither `useCssTransition` nor `useWindowTransition`: it
 * implements its own hooks and reads only `origin`, `target` and `disabled`.
 ********************************************************/
export interface ITransitionTranslateScaleProps extends Omit<ITransitionProps, 'group' | 'mode' | 'hideOnLeave' | 'leaveAbsolute'> {}

/** Slot signatures shared by every `<Origam*>` transition wrapper
 *  (Fade, SlideX/Y, ExpandX/Y, ScaleRotate, TranslateScale, …) — a
 *  single unscoped `default` slot holding the transitioned content. */
export interface ITransitionSlots {
    /*********************************************************
     * default
     *
     * @description
     * Element that is transitioned.
     ********************************************************/
    default?: () => any
}

/*********************************************************
 * ITransitionEmits
 *
 * @description
 * Emit signatures shared by every `<Origam*>` transition wrapper
 * (Fade, SlideX/Y, ExpandX/Y, ScaleRotate, TranslateScale,
 * WindowXTranslate, WindowYTranslate, WindowXReverseTranslate,
 * WindowYReverseTranslate, TranslatePicker, ReverseTranslatePicker,
 * TranslateBottom, Snack, `<OrigamTransition>` itself, …) — verified
 * empty component by component: none of the 16 family members call
 * `emit(...)` or relay a child event, they only wire the native Vue
 * `<transition>` enter/leave hooks internally. Intra-family sharing,
 * mirroring `ITransitionSlots` above.
 ********************************************************/
export interface ITransitionEmits {}
