import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { Ref } from 'vue'
import { CATALOG_TOC_READ_LINE_MARGIN } from '~/consts/catalog-fiche.const'
import type { ICatalogFicheSection } from '~/interfaces/catalog-fiche.interface'

/**
 * Suivi de la section lue d'une fiche, sans timer : un IntersectionObserver dont la zone
 * utile est une ligne à 35 % du haut de l'écran. Les bandes se touchent : exactement
 * une la traverse. Au-dessus de la première et sous la dernière, la dernière lue reste.
 */
export function useCatalogToc (sections: Ref<ICatalogFicheSection[]>) {
    const activeId = ref(sections.value[0]?.id ?? '')
    let observer: IntersectionObserver | null = null

    const activeIndex = computed(() => Math.max(0, sections.value.findIndex(section => section.id === activeId.value)))
    /** Part du rail déjà encrée : jusqu'à l'item lu inclus. */
    const progress = computed(() => (sections.value.length === 0 ? 0 : (activeIndex.value + 1) / sections.value.length))

    const observe = () => {
        observer?.disconnect()
        observer = new IntersectionObserver((entries) => {
            const crossing = entries.find(entry => entry.isIntersecting)
            if (crossing) {
                activeId.value = crossing.target.id
            }
        }, { rootMargin: CATALOG_TOC_READ_LINE_MARGIN, threshold: 0 })
        for (const { id } of sections.value) {
            const element = document.getElementById(id)
            if (element) {
                observer.observe(element)
            }
        }
    }

    const scrollTo = (id: string) => {
        const element = document.getElementById(id)
        if (!element) {
            return
        }
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        element.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
        activeId.value = id
    }

    onMounted(observe)
    watch(sections, () => {
        if (!sections.value.some(section => section.id === activeId.value)) {
            activeId.value = sections.value[0]?.id ?? ''
        }
        if (import.meta.client) {
            observe()
        }
    }, { flush: 'post' })
    onBeforeUnmount(() => observer?.disconnect())

    return { activeId, progress, scrollTo }
}
