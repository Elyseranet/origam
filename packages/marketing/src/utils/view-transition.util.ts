import { VIEW_TRANSITION_HERO_ATTR, VIEW_TRANSITION_HERO_PARTS, VIEW_TRANSITION_TYPE } from '~/consts/view-transition.const'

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
