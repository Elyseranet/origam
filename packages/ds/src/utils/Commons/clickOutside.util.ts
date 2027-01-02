import type { IClickOutsideDirectiveBinding } from '../../interfaces/Commons/clickOutside.interface'

import { attachedRoot } from './dom.util'

function defaultConditional (): boolean {
    return true
}

/**
 * Check event.
 *
 * @param e       …
 * @param el      …
 * @param binding …
 * @returns …
 */
export function checkEvent (e: MouseEvent, el: HTMLElement, binding: IClickOutsideDirectiveBinding): boolean {
    /*********************************************************
     * Inactive first
     *
     * @description
     * `include` can be expensive, so it is not called when inactive. ⛔ Only
     * `false` counts: components that do not toggle return nothing.
     ********************************************************/
    if (!e || checkIsActive(e, binding) === false) return false

    /*********************************************************
     * Shadow root
     *
     * @description
     * From the outside, a click inside a shadow root targets its host: it is
     * ignored.
     ********************************************************/
    const root = attachedRoot(el)
    if (
        typeof ShadowRoot !== 'undefined' &&
        root instanceof ShadowRoot &&
        root.host === e.target
    ) return false

    const elements = (typeof binding.value === 'object' && binding.value.include) ? binding.value.include() : []
    elements.push(el)

    /*********************************************************
     * Capture phase
     *
     * @description
     * This runs before the click reaches the elements outside.
     ********************************************************/
    return !elements.some(el => el?.contains(e.target as Node))
}

/**
 * Check is active.
 *
 * @param e       …
 * @param binding …
 * @returns …
 */
export function checkIsActive (e: MouseEvent, binding: IClickOutsideDirectiveBinding): boolean | void {
    const isActive = (typeof binding.value === 'object' && binding.value.closeConditional) || defaultConditional

    return isActive(e)
}

/**
 * Directive.
 *
 * @param e       …
 * @param el      …
 * @param binding …
 */
export function directive (e: MouseEvent, el: HTMLElement, binding: IClickOutsideDirectiveBinding) {
    const handler = typeof binding.value === 'function' ? binding.value : binding.value.handler

    if (el._clickOutside?.lastMousedownWasOutside && checkEvent(e, el, binding)) {
        /*********************************************************
         * Timer borne a la duree de vie de l'ELEMENT (#753)
         *
         * @description
         * Le handler est differe d'un macrotask. Le hook `unmounted` de
         * la directive retirait les ecouteurs mais n'annulait pas un
         * timer deja arme — et le cas nominal tombe pile dedans : un
         * clic exterieur qui FERME le composant declenche ce timer, puis
         * le demontage, puis le timer. Le handler s'executait donc sur un
         * composant disparu.
         *
         * @description
         * La portee ici est l'element, pas un scope Vue : pas de
         * `tryOnScopeDispose` a accrocher. Le handle est donc range sur
         * `el._clickOutside`, la ou vit deja tout l'etat de cette
         * directive, et `unmounted` le purge.
         ********************************************************/
        const store = el._clickOutside

        const id = setTimeout(() => {
            store.timers?.delete(id)

            if (checkIsActive(e, binding) && handler) {
                handler(e)
            }
        }, 0)

        store.timers ??= new Set<ReturnType<typeof setTimeout>>()
        store.timers.add(id)
    }
}

/**
 * Handle shadow.
 *
 * @param el       …
 * @param callback …
 */
export function handleShadow (el: HTMLElement, callback: (root: Document | ShadowRoot) => void): void {
    const root = attachedRoot(el)

    callback(document)

    if (typeof ShadowRoot !== 'undefined' && root instanceof ShadowRoot) {
        callback(root)
    }
}
