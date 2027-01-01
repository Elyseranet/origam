import type {
    IClickEmits,
    ICommonsComponentProps,
    ITagProps
} from '../Commons/commons.interface'
import type { ITransitionHostProps } from '../Commons/transition-component.interface'

/*********************************************************
 * IOverlayScrimProps
 *
 * @description
 * Props of the scrim behind an overlay.
 ********************************************************/
export interface IOverlayScrimProps extends ICommonsComponentProps, ITagProps, ITransitionHostProps, IScrimProps {
    /*********************************************************
     * active
     *
     * @description
     * Whether the scrim is shown.
     ********************************************************/
    active?: boolean
}

export interface IScrimProps {
    /*********************************************************
     * scrim
     *
     * @description
     * Backdrop behind the content: `true`, `false` or a color.
     ********************************************************/
    scrim?: boolean | string
}

/** Emits fired by `<OrigamOverlayScrim>` — click + pointer hover events
 *  surface to the parent overlay (so it can close on backdrop click
 *  or pause its auto-close timer while the pointer is over the scrim). */
export interface IOverlayScrimEmits extends IClickEmits {
    /*********************************************************
     * mouseenter
     *
     * @description
     * The pointer entered the element.
     ********************************************************/
    (e: 'mouseenter', domEvent: MouseEvent): void
    /*********************************************************
     * mouseleave
     *
     * @description
     * The pointer left the element.
     ********************************************************/
    (e: 'mouseleave', domEvent: MouseEvent): void
}

/*********************************************************
 * IOverlayScrimSlots
 *
 * @description
 * `<OrigamOverlayScrim>` renders a single self-closing backdrop `<div>`
 * (wrapped in `<OrigamTransition>`) — no `<slot>` in its template.
 ********************************************************/
export interface IOverlayScrimSlots {}
