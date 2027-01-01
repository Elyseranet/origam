import type { TSnackbarActiveProps, TSnackbarHoverProps, TSnackbarOverlayProps } from '../../types/Snackbar/snackbar.type'
import type { Ref } from 'vue'
import type { ITonalProps } from '../Commons/tonal.interface'
import type {
    IBgColorProps,
    IColorProps
} from '../Commons/color.interface'
import type { IBorderProps } from '../Commons/border.interface'
import type {
    ICommonsComponentEmits,
    ICommonsComponentProps
} from '../Commons/commons.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type { ILocationProps } from '../Commons/location.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IPositionProps } from '../Commons/position.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'
import type { IStatusProps } from '../Commons/status.interface'
import type { ITransitionComponentProps } from '../Commons/transition-component.interface'

export interface ISnackbarProps extends ICommonsComponentProps, IStatusProps, IColorProps, IBgColorProps, TSnackbarOverlayProps, IPositionProps, ILocationProps, IRoundedProps, IBorderProps, IPaddingProps, IMarginProps, IElevationProps, ITransitionComponentProps, TSnackbarActiveProps, TSnackbarHoverProps, ITonalProps {
    multiLine?: boolean
    text?: string
    timer?: boolean | string
    timeout?: number | string
    vertical?: boolean
}

/* `<OrigamSnackbar>` ne déclarait AUCUN emit alors que son
 * `useVModel(props, 'modelValue')` est écrit à l'expiration du `timeout`
 * (`isActive.value = false`) et au swipe-to-dismiss (`handleTouchend`).
 * Comme pour `<OrigamRadioGroup>`, Vue n'avertit pas — pas d'option
 * `emits`, pas de contrôle — et le symptôme était `onUpdate:modelValue`
 * bloqué dans `$attrs`. Prouvé au runtime dans
 * `packages/tests/TU/origam/relay-emits-declaration.spec.ts`. */
/** Emits fired by `<OrigamSnackbar>` — fermeture auto ou par geste. */
export interface ISnackbarEmits extends ICommonsComponentEmits {}

/** Slot signatures for `<OrigamSnackbar>` — the nested
 *  `<OrigamSnackbarItem>`'s `prepend` / `title` / `message` chrome,
 *  plus the unscoped `default` and the `action` slot. */
export interface ISnackbarSlots {
    /*********************************************************
     * prepend
     *
     * @description
     * Replaces the leading icon.
     ********************************************************/
    prepend?: () => any
    /*********************************************************
     * title
     *
     * @description
     * Replaces the title.
     ********************************************************/
    title?: () => any
    /*********************************************************
     * text
     *
     * @description
     * Custom body text.
     ********************************************************/
    text?: () => any
    /*********************************************************
     * message
     *
     * @description
     * Replaces the body text.
     ********************************************************/
    message?: () => any
    /*********************************************************
     * default
     *
     * @description
     * Custom content of the snackbar.
     ********************************************************/
    default?: () => any
    /*********************************************************
     * action
     *
     * @description
     * Action area; receives `isActive`, which can be set to `false` to close.
     ********************************************************/
    action?: (data: { isActive: Ref<boolean> }) => any
}
