import { computed, ref, watch, type Ref } from 'vue'

import { useT } from './useT'

import { CATALOG_RELATED_LIMIT } from '../consts/catalog-detail-nav.const'

/**
 * useUsedBy — la règle unique de la bande « Utilisé par » (§5.3) pour les
 * types, enums, interfaces et constantes : tout afficher jusqu'à
 * `CATALOG_RELATED_LIMIT` références ; au-delà, un sous-ensemble ANNONCÉ
 * (« 12 sur 40 références ») et un bouton « Voir les 40 ». Jamais un
 * sous-ensemble muet.
 */
export function useUsedBy<T> (items: Ref<readonly T[] | undefined>, limit = CATALOG_RELATED_LIMIT) {
    const { t, tn } = useT()

    const isOpen = ref(false)
    const total = computed(() => items.value?.length ?? 0)
    const isCollapsible = computed(() => total.value > limit)
    const shown = computed(() => (isCollapsible.value && !isOpen.value ? (items.value ?? []).slice(0, limit) : (items.value ?? [])))

    // Une autre fiche repart repliée.
    watch(items, () => {
        isOpen.value = false
    })

    const countLabel = computed(() => (isCollapsible.value && !isOpen.value
        ? tn('catalog_fiche.used_by_partial', total.value, { one: '{shown} of {count} reference', other: '{shown} of {count} references' }, { shown: shown.value.length })
        : tn('catalog_fiche.used_by_count', total.value, { one: '{count} reference', other: '{count} references' })))

    const toggleLabel = computed(() => (isOpen.value
        ? t('catalog_nav.related_show_fewer', 'Show fewer')
        : tn('catalog_fiche.used_by_show_all', total.value, { one: 'Show all {count}', other: 'Show all {count}' })))

    const toggle = () => {
        isOpen.value = !isOpen.value
    }

    return { shown, total, isCollapsible, isOpen, countLabel, toggleLabel, toggle }
}
