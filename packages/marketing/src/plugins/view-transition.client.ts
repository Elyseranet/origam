import { clearHeroTransition, markHeroTransition, transitionTypeOfLink } from '~/utils/view-transition.util'

/**
 * Prépare les View Transitions de page (#1730) au clic, avant que le routeur ne photographie l'ancienne page :
 * la carte cliquée porte les noms partagés (planche, nom) que l'en-tête de la fiche reprend, et un lien
 * précédent / suivant pose son sens sur la transition pour que le contenu glisse du bon côté.
 */
export default defineNuxtPlugin(nuxtApp => {
    let type: string | null = null

    document.addEventListener('click', event => {
        const link = event.target instanceof Element ? event.target.closest('a') : null

        clearHeroTransition()
        type = null

        if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

        type = transitionTypeOfLink(link)
        markHeroTransition(link.closest('.catalog-tile'))
    }, { capture: true })

    nuxtApp.hook('page:view-transition:start', transition => {
        if (type) transition.types?.add(type)

        type = null
    })
})
