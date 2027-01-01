import type { DirectiveBinding } from 'vue'

export interface IRippleProps {
    /*********************************************************
     * ripple
     *
     * @description
     * Ripple effect on press; an object adds a CSS class to the ripple.
     ********************************************************/
    ripple?: boolean | { class: string }
}

export interface IRippleDirectiveBinding extends Omit<DirectiveBinding, 'modifiers' | 'value'> {
    value?: boolean | IRippleOptions
    modifiers: {
        center?: boolean
        circle?: boolean
        stop?: boolean
    }
}

export interface IRippleOptions {
    class?: string
    center?: boolean
    circle?: boolean
}

export interface IRippleHtmlElement extends HTMLElement {
    _ripple?: IRippleHtmlElementRipple
}

export interface IRippleHtmlElementRipple {
    enabled?: boolean
    centered?: boolean
    circle?: boolean
    class?: string
    touched?: boolean
    isTouch?: boolean
    showTimer?: number
    showTimerCommit?: null | (() => void)
    /*********************************************************
     * timers
     *
     * @description
     * Pending ripple animation timers, cancelled when the element is unmounted.
     *
     * @remarks
     * The three timeouts of `RIPPLES.show` / `hide` drive the `--enter`,
     * `--in` and `--out` phases and can outlive a button removed by its
     * own click. The owner is the element (a directive), not a Vue
     * scope, so the handles live with the rest of the ripple state.
     ********************************************************/
    timers?: Set<ReturnType<typeof setTimeout>>
}

export interface IRippleElement extends Element {
    dataset?: IRippleElementDataset
}

export interface IRippleElementDataset {
    isHiding?: string
    activated?: string
}
