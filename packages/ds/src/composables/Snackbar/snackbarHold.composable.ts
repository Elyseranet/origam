import { shallowRef } from 'vue'

import { focusableChildren } from '../../utils/Commons/commons.util'

/*********************************************************
 * useSnackbarHold
 *
 * @description
 * WCAG 2.2.1 — holds an auto-dismiss countdown while the pointer is over a
 * snackbar (or a stack) or the focus is inside it, and gives the focus back
 * when what carried it is closed.
 *
 * Internal to `<origam-snackbar>` and `<origam-snackbar-group>`.
 *
 * @example
 * ```ts
 * const { isHeld, listeners, release, restoreFocus } = useSnackbarHold(pause, resume)
 * // <div v-on="listeners">
 * ```
 *
 * @description
 * Call BEFORE `scope` leaves the DOM. A keyboard user's focus goes to the
 * first control of `next`, else back where it was before entering; a
 * pointer user's is only blurred, so the countdown is not held for ever.
 *
 * @param pause Pauses the dismiss countdown.
 * @param resume Resumes the dismiss countdown.
 ********************************************************/
export function useSnackbarHold (pause: () => void, resume: () => void) {
    const isHeld = shallowRef(false)
    let isHovered = false
    let isFocused = false
    let root: HTMLElement | undefined
    let previousFocus: HTMLElement | undefined

    const sync = () => {
        const held = isHovered || isFocused
        if (held === isHeld.value) return

        isHeld.value = held
        if (held) pause()
        else resume()
    }

    const listeners = {
        pointerenter: () => {
            isHovered = true
            sync()
        },
        pointerleave: () => {
            isHovered = false
            sync()
        },
        focusin: (event: FocusEvent) => {
            root = event.currentTarget as HTMLElement
            const from = event.relatedTarget as HTMLElement | null
            if (from && !root.contains(from)) previousFocus = from
            isFocused = true
            sync()
        },
        focusout: (event: FocusEvent) => {
            if ((event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) return
            isFocused = false
            sync()
        }
    }

    const release = () => {
        isHovered = false
        isFocused = false
        sync()
    }

    const restoreFocus = (scope: Element | undefined = root, next: Array<Element> = []) => {
        const active = document.activeElement as HTMLElement | null
        if (!active || !scope?.contains(active)) return

        const target = next.flatMap(el => focusableChildren(el))[0] ?? (previousFocus?.isConnected ? previousFocus : undefined)

        if (target && active.matches(':focus-visible')) target.focus()
        else active.blur()
    }

    return { isHeld, listeners, release, restoreFocus }
}
