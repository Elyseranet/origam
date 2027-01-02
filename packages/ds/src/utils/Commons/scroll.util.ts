import { SCROLL_LOCKS } from '../../consts/Commons/scroll-lock.const'
import type { IScrollStrategyData, IScrollStrategyProps } from '../../interfaces/Commons/scroll.interface'

import { convertToUnit, coversViewport } from './commons.util'
import { requestNewFrame } from './requestNewFrame.util'

import { EffectScope, onScopeDispose } from 'vue'

/**
 * Get scroll parent.
 *
 * @param el            …
 * @param includeHidden …
 */
export function getScrollParent (el?: HTMLElement, includeHidden = false) {
    while (el) {
        if (includeHidden ? isPotentiallyScrollable(el) : hasScrollbar(el)) return el
        el = el.parentElement!
    }

    return document.scrollingElement as HTMLElement
}

/**
 * Get scroll parents.
 *
 * @param el     …
 * @param stopAt …
 */
export function getScrollParents (el?: Element | null, stopAt?: Element | null) {
    const elements: Array<HTMLElement> = []

    if (stopAt && el && !stopAt.contains(el)) return elements

    while (el) {
        if (hasScrollbar(el)) elements.push(el as HTMLElement)
        if (el === stopAt) break
        el = el.parentElement!
    }

    return elements
}

/**
 * Has scrollbar.
 *
 * @param el …
 */
export function hasScrollbar (el?: Element | null) {
    if (!el || el.nodeType !== Node.ELEMENT_NODE) return false

    const style = window.getComputedStyle(el)
    return style.overflowY === 'scroll' || (style.overflowY === 'auto' && el.scrollHeight > el.clientHeight)
}

/**
 * Is potentially scrollable.
 *
 * @param el …
 */
export function isPotentiallyScrollable (el?: Element | null) {
    if (!el || el.nodeType !== Node.ELEMENT_NODE) return false

    const style = window.getComputedStyle(el)
    return ['scroll', 'auto'].includes(style.overflowY)
}

/**
 * Close scroll strategy.
 *
 * @param data …
 */
export function closeScrollStrategy (data: IScrollStrategyData) {
    const onScroll = () => {
        data.isActive.value = false
    }

    bindScroll(data.targetEl.value ?? data.contentEl.value, onScroll)
}

/*********************************************************
 * lockScroll
 *
 * @description
 * Locks the scroll of an element where it is (`overflow: hidden` keeps the
 * position) and returns the unlock. Counted, so stacked modals release in any
 * order. A classic scrollbar keeps its gutter, so nothing jumps sideways.
 *
 * @param el Element whose scroll is locked.
 * @returns Function that releases the lock.
 ********************************************************/
export function lockScroll (el: HTMLElement) {
    const lock = SCROLL_LOCKS.get(el) ?? {count: 0, overflow: el.style.overflow, scrollbarGutter: el.style.scrollbarGutter}

    if (!lock.count) {
        const width = el === document.documentElement ? window.innerWidth - el.clientWidth : el.offsetWidth - el.clientWidth

        if (width > 0) el.style.scrollbarGutter = 'stable'
        el.style.overflow = 'hidden'
        SCROLL_LOCKS.set(el, lock)
    }

    lock.count++

    return () => {
        if (--lock.count) return

        el.style.overflow = lock.overflow
        el.style.scrollbarGutter = lock.scrollbarGutter
        SCROLL_LOCKS.delete(el)
    }
}

/*********************************************************
 * blockScrollStrategy
 *
 * @description
 * Block scroll strategy: locks the scroll parents, and the page itself unless the
 * overlay is confined to a part of it (#2052). No `--origam-body-scroll-*` on the
 * page: it does not move. The overlay's own scrollers are left alone, or the
 * end of a long dialog is out of reach (#563).
 ********************************************************/
export function blockScrollStrategy (data: IScrollStrategyData, props: IScrollStrategyProps) {
    const offsetParent = data.root.value?.offsetParent
    /*********************************************************
     * Note
     *
     * @description
     * A container already locked by another overlay has no scrollbar left: find it in the registry,
     * so that every overlay holds its own count.
     ********************************************************/
    const lockedParents = [data.targetEl.value, data.contentEl.value].flatMap(start => {
        const parents: Array<HTMLElement> = []

        for (let el = start; el; el = el.parentElement ?? undefined) if (SCROLL_LOCKS.has(el)) parents.push(el)

        return parents
    })
    const containers = [...new Set([
        ...getScrollParents(data.targetEl.value, props.contained ? offsetParent : undefined),
        ...getScrollParents(data.contentEl.value, props.contained ? offsetParent : undefined),
        ...lockedParents
    ])].filter(el => el !== document.documentElement && !data.root.value!.contains(el))
    const scrollElements = containers.filter(el => !el.classList.contains('origam-overlay--scroll-blocked'))
    const scrollbarWidth = window.innerWidth - document.documentElement.offsetWidth

    const scrollableParent = offsetParent || document.documentElement
    if (hasScrollbar(scrollableParent)) {
        data.root.value!.classList.add('origam-overlay--scroll-blocked')
    }

    scrollElements.forEach((el) => {
        el.style.setProperty('--origam-body-scroll-x', convertToUnit(-el.scrollLeft))
        el.style.setProperty('--origam-body-scroll-y', convertToUnit(-el.scrollTop))

        el.style.setProperty('--origam-scrollbar-offset', convertToUnit(scrollbarWidth))
        el.classList.add('origam-overlay--scroll-blocked')
    })

    const unlocks = containers.map(el => lockScroll(el))

    if (!props.contained && coversViewport(data.root.value!)) unlocks.push(lockScroll(document.documentElement))

    onScopeDispose(() => {
        unlocks.forEach(unlock => unlock())
        scrollElements.forEach((el) => {
            const x = parseFloat(el.style.getPropertyValue('--origam-body-scroll-x'))
            const y = parseFloat(el.style.getPropertyValue('--origam-body-scroll-y'))

            const scrollBehavior = el.style.scrollBehavior

            el.style.scrollBehavior = 'auto'
            el.style.removeProperty('--origam-body-scroll-x')
            el.style.removeProperty('--origam-body-scroll-y')
            el.style.removeProperty('--origam-scrollbar-offset')
            el.classList.remove('origam-overlay--scroll-blocked')

            el.scrollLeft = -x
            el.scrollTop = -y

            el.style.scrollBehavior = scrollBehavior
        })
        if (hasScrollbar(scrollableParent)) {
            data.root.value!.classList.remove('origam-overlay--scroll-blocked')
        }
    })
}

/**
 * Reposition scroll strategy.
 *
 * @param data   …
 * @param _props …
 * @param scope  …
 */
export function repositionScrollStrategy (data: IScrollStrategyData, _props: IScrollStrategyProps, scope: EffectScope) {
    let slow = false
    let raf = -1
    let ric = -1

    const update = (e: Event) => {
        requestNewFrame(() => {
            const start = performance.now()
            data.updateLocation.value?.(e)
            const time = performance.now() - start
            slow = time / (1000 / 60) > 2
        })
    }

    /*********************************************************
     * deferUpdate
     *
     * @description
     * When the position is slow to compute, the update waits for the end of
     * the scroll, that is two frames without an event.
     ********************************************************/
    const deferUpdate = (e: Event) => {
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(() => {
            raf = requestAnimationFrame(() => {
                update(e)
            })
        })
    }

    ric = (typeof requestIdleCallback === 'undefined' ? (cb: () => number) => cb() : requestIdleCallback)(() => {
        scope.run(() => {
            bindScroll(data.targetEl.value ?? data.contentEl.value, e => {
                if (slow) {
                    deferUpdate(e)
                } else {
                    update(e)
                }
            })
        })

        return 0
    })

    onScopeDispose(() => {
        if (typeof cancelIdleCallback !== 'undefined') {
            cancelIdleCallback(ric)
        }

        cancelAnimationFrame(raf)
    })
}

/**
 * Bind scroll.
 *
 * @param el       …
 * @param onScroll …
 */
export function bindScroll (el: HTMLElement | undefined, onScroll: (e: Event) => void) {
    const scrollElements = [document, ...getScrollParents(el)]

    scrollElements.forEach(el => {
        el.addEventListener('scroll', onScroll, {passive: true})
    })

    onScopeDispose(() => {
        scrollElements.forEach(el => {
            el.removeEventListener('scroll', onScroll)
        })
    })
}
