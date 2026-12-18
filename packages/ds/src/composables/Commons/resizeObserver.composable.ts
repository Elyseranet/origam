import { IN_BROWSER } from '../../consts/Commons/commons.const'

import type { IResizeState } from '../../interfaces/Commons/resizeObserver.interface'

import { refElement } from '../../utils/Commons/commons.util'
import { onBeforeUnmount, readonly, ref, watch } from 'vue'

/*********************************************************
 * useResizeObserver
 *
 * @description
 * Exposes `resizeRef` (a template ref to place on the observed element) and a read-only
 * `contentRect` through a `ResizeObserver` that follows the element across re-renders. Outside
 * a browser no observer is created.
 *
 * Expose `resizeRef` (template ref a poser sur l'element observe) et
 * `contentRect` (lecture seule) via un `ResizeObserver` re-attache
 * automatiquement quand `resizeRef` change d'element, meme pattern que
 * `useIntersectionObserver`. `box: 'border'` lit `getBoundingClientRect()`
 * de la cible plutot que l'`entries[0].contentRect` du callback natif.
 *
 * @description
 * Hors navigateur (`!IN_BROWSER`), aucun observer n'est cree —
 * `contentRect` reste `undefined` en permanence, silencieusement, meme
 * comportement de garde que `useIntersectionObserver`.
 ********************************************************/
export function useResizeObserver<T extends Element = HTMLElement> (callback?: ResizeObserverCallback, box: 'content' | 'border' = 'content'): IResizeState<T> {
    const contentRect = ref<DOMRectReadOnly>()
    const resizeRef = ref<T | null>()

    if (IN_BROWSER) {
        const observer = new ResizeObserver((entries: Array<ResizeObserverEntry>) => {
            callback?.(entries, observer)

            if (!entries.length) return

            if (box === 'content') {
                contentRect.value = entries[0].contentRect
            } else {
                contentRect.value = entries[0].target.getBoundingClientRect()
            }
        })

        onBeforeUnmount(() => {
            observer.disconnect()
        })

        watch(resizeRef, (newValue, oldValue) => {
            if (oldValue) {
                observer.unobserve(refElement(oldValue as unknown as HTMLElement) as Element)
                contentRect.value = undefined
            }

            if (newValue) observer.observe(refElement(newValue as unknown as HTMLElement) as Element)
        }, {
            flush: 'post'
        })
    }

    return {
        resizeRef,
        contentRect: readonly(contentRect)
    }
}
