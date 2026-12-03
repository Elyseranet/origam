import { nextTick } from 'vue'
import { VIEW_TRANSITION_HERO_ATTR, VIEW_TRANSITION_HERO_PARTS, VIEW_TRANSITION_NAME, VIEW_TRANSITION_TYPE } from '~/consts/view-transition.const'

/** Vrai quand le navigateur sait animer un changement d'état (`document.startViewTransition`). */
export const supportsViewTransition = (): boolean => typeof document !== 'undefined' && typeof document.startViewTransition === 'function'

const prefersReducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Exécute `update` (qui change l'état affiché) dans une View Transition : le navigateur photographie avant, attend
 * la mise à jour du DOM, photographie après, puis anime la différence en CSS (`::view-transition-*`).
 * Sans l'API, sous `prefers-reduced-motion: reduce`, ou quand `enabled` est faux, la mise à jour est simplement immédiate.
 */
export async function runViewTransition (update: () => Promise<unknown> | unknown, enabled = true): Promise<void> {
    if (!enabled || !supportsViewTransition() || prefersReducedMotion()) {
        await update()

        return
    }

    const transition = document.startViewTransition(async () => {
        await update()
        await nextTick()
    })

    await transition.updateCallbackDone
}

/** Nom de transition unique d'une carte ; un identifiant CSS ne porte ni point ni espace. */
export const tileTransitionName = (slug: string): string => `${ VIEW_TRANSITION_NAME.TILE_PREFIX }${ slug.replace(/[^a-zA-Z0-9_-]/g, '-') }`

/** Retire les noms partagés restés sur une carte (navigation avortée) : deux éléments de même nom feraient échouer la transition. */
export function clearHeroTransition (root: ParentNode = document): void {
    for (const el of root.querySelectorAll<HTMLElement>(`[${ VIEW_TRANSITION_HERO_ATTR }]`)) {
        el.style.removeProperty('view-transition-name')
        el.removeAttribute(VIEW_TRANSITION_HERO_ATTR)
    }
}

/** Pose les noms partagés sur la planche et le nom de la carte cliquée, et sur elle seule. */
export function markHeroTransition (tile: Element | null): void {
    clearHeroTransition()

    if (!tile) return

    for (const part of VIEW_TRANSITION_HERO_PARTS) {
        const el = tile.querySelector<HTMLElement>(part.selector)

        if (!el) continue

        el.style.setProperty('view-transition-name', part.name)
        el.setAttribute(VIEW_TRANSITION_HERO_ATTR, '')
    }
}

/** Le sens de navigation d'un lien précédent / suivant (`rel`), ou `null` pour tout autre lien. */
export function transitionTypeOfLink (link: Element): string | null {
    const rel = link.getAttribute('rel')

    return rel === VIEW_TRANSITION_TYPE.NEXT || rel === VIEW_TRANSITION_TYPE.PREV ? rel : null
}
