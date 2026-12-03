/**
 * useGlobalSearch — index global pour la command palette du header.
 *
 * Construit un tableau ICommand depuis les 8 catégories du catalogue
 * (`/api/reference/{kind}`) et les pages statiques.
 *
 * Chargement PARESSEUX : aucune des 8 catégories n'est demandée au montage du
 * layout. Elles sont téléchargées une fois, à la première ouverture de la
 * palette (`ensureLoaded`). Avant ce changement, 4 catégories (332 Ko) étaient
 * sérialisées dans le HTML de CHAQUE page ; en ajouter 4 de plus (+654 Ko)
 * aurait presque triplé ce coût pour des visiteurs qui n'ouvrent jamais ⌘K.
 *
 * Filtre de catégorie : `OrigamCommandPalette` n'a pas de prop de filtre, on lui
 * passe donc un `commands` déjà restreint (catégorie + requête + plafond) — voir
 * `utils/global-search.util.ts`.
 *
 * Locale (ADR #325) : chaque `descriptionFallback` vient du serveur en texte
 * localisé ; `useReferenceCatalog` transmet `?locale=` et l'inclut dans la clé.
 */
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import type { ICommand } from 'origam/interfaces'

import {
    GLOBAL_SEARCH_ALL_CATEGORY,
    GLOBAL_SEARCH_RESULT_CAP,
    GLOBAL_SEARCH_STATIC_PAGES,
    GLOBAL_SEARCH_STATIC_PAGE_HREFS,
    TEASER_PER_CATEGORY
} from '~/consts/global-search.const'
import { CATALOG_CATEGORIES } from '~/consts/catalog-category.const'
import type { IGlobalSearchEntry } from '~/interfaces/global-search.interface'
import type { TGlobalSearchCategory } from '~/types/global-search.type'
import { useReferenceCatalog } from '~/composables/useApiReference'
import { useT } from '~/composables/useT'
import { buildCategoryCommands, buildStaticPageCommands, globalSearchCategoryHref, searchCommands } from '~/utils/global-search.util'

export function useGlobalSearch () {
    const { locale } = useI18n()
    const { t } = useT()

    const category = ref<TGlobalSearchCategory>(GLOBAL_SEARCH_ALL_CATEGORY)
    const query = ref('')
    const requested = ref(false)

    const catalogs = CATALOG_CATEGORIES.map(f => ({
        category: f,
        catalog: useReferenceCatalog<IGlobalSearchEntry>(f.kind, undefined, { lazy: true })
    }))

    const isLoading = computed(() => requested.value && catalogs.some(c => c.catalog.status.value === 'pending'))

    async function loadAll (): Promise<void> {
        await Promise.all(catalogs.map(c => c.catalog.execute()))
    }

    function ensureLoaded (): void {
        if (requested.value) return

        requested.value = true
        void loadAll()
    }

    watch(locale, () => {
        if (requested.value) void loadAll()
    })

    const pages = computed<ICommand[]>(() =>
        buildStaticPageCommands(GLOBAL_SEARCH_STATIC_PAGES, t('chrome.search_group_pages', 'Pages'), t)
    )

    const poolsByCategory = computed(() => {
        const pools = new Map<string, ICommand[]>()

        for (const { category: f, catalog } of catalogs) {
            pools.set(f.kind, buildCategoryCommands(f, catalog.data.value ?? [], t))
        }

        return pools
    })

    const totalEntries = computed(() => {
        let total = 0

        poolsByCategory.value.forEach(pool => { total += pool.length })

        return total
    })

    const commands = computed<ICommand[]>(() => {
        const needle = query.value.trim()
        const selected = category.value

        if (selected !== GLOBAL_SEARCH_ALL_CATEGORY) {
            return searchCommands(poolsByCategory.value.get(selected) ?? [], needle, GLOBAL_SEARCH_RESULT_CAP)
        }

        if (!needle) {
            const teaser = CATALOG_CATEGORIES.flatMap(f =>
                (poolsByCategory.value.get(f.kind) ?? []).slice(0, TEASER_PER_CATEGORY)
            )

            return [...pages.value, ...teaser]
        }

        const all = [...pages.value, ...CATALOG_CATEGORIES.flatMap(f => poolsByCategory.value.get(f.kind) ?? [])]

        return searchCommands(all, needle, GLOBAL_SEARCH_RESULT_CAP)
    })

    function setQuery (value: string): void {
        query.value = value
    }

    function resetQuery (): void {
        query.value = ''
    }

    function setCategory (value: TGlobalSearchCategory): void {
        category.value = value
    }

    /** Passe à la catégorie suivante (ou précédente) du cycle « Tout, catégorie 1 … catégorie 8 ». */
    function cycleCategory (step: 1 | -1): void {
        const order: TGlobalSearchCategory[] = [GLOBAL_SEARCH_ALL_CATEGORY, ...CATALOG_CATEGORIES.map(f => f.kind)]
        const index = order.indexOf(category.value)

        category.value = order[(index + step + order.length) % order.length]!
    }

    function getHref (commandId: string): string {
        return globalSearchCategoryHref(commandId) ?? GLOBAL_SEARCH_STATIC_PAGE_HREFS[commandId] ?? '/'
    }

    return {
        commands,
        category,
        isLoading,
        totalEntries,
        ensureLoaded,
        setQuery,
        resetQuery,
        setCategory,
        cycleCategory,
        getHref
    }
}
