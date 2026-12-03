import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { CATALOG_CARD_SEED_KEY, CATALOG_INDEX_ROUTES, CATALOG_SHAPE_WEIGHTS, CATALOG_TILE_MAX_LISTED, CATALOG_TILE_MAX_USER_ICONS } from '~/consts/catalog-mosaic.const'
import { CATALOG_CATEGORY_ICONS } from '~/consts/catalog-icon.const'
import { CATALOG_CATEGORY_PASTEL, CATALOG_PASTEL_FALLBACK } from '~/consts/catalog-tile.const'
import { CATALOG_FILTER_FACET, CATALOG_QUERY_KEY } from '~/enums/catalog-mosaic.enum'
import { useReferenceCatalog, useReferenceCategoryTiles } from '~/composables/useApiReference'
import { useT } from '~/composables/useT'
import type {
    ICatalogCategory,
    ICatalogEntry,
    ICatalogFilters,
    ICatalogFilterTag,
    ICatalogTile,
    ICatalogUsesOption
} from '~/interfaces/catalog-index.interface'
import type { ICatalogCategoryTile } from '~/interfaces/catalog-tile.interface'
import type { TReferenceKind } from '~/types/api-reference.type'
import { catalogComponentIcon, catalogIcon } from '~/utils/catalog-icon.util'
import { drawCardFormats } from '~/utils/catalog-card-draw.util'
import { filterTiles, normalizeSearch } from '~/utils/catalog-mosaic.util'
import { VIEW_TRANSITION_MAX_ANIMATED_TILES } from '~/consts/view-transition.const'
import { runViewTransition } from '~/utils/view-transition.util'

/*********************************************************
 * Valeurs de l'URL
 *
 * @description
 * `?categorie=a,b` : une liste séparée par des virgules. Une valeur absente,
 * vide ou répétée donne une liste vide.
 ********************************************************/
const readList = (value: unknown): string[] => {
    const raw = Array.isArray(value) ? value.join(',') : typeof value === 'string' ? value : ''

    return raw.split(',').map(item => item.trim()).filter(Boolean)
}

const readText = (value: unknown): string => (Array.isArray(value) ? String(value[0] ?? '') : typeof value === 'string' ? value : '')

/**
 * Les entrées d'une liste du catalogue, prêtes à s'afficher en mosaïque, et l'état de filtrage porté par l'URL
 * (`?q=`, `?categorie=`, `?tag=`, ce dernier portant les capacités) : partageable, et lisible au rendu serveur.
 */
export async function useCatalogIndex (kind: TReferenceKind) {
    const { t } = useT()
    const route = useRoute()
    const router = useRouter()

    // Avant le premier `await` : après lui, `useNuxtApp()` n'a plus de contexte.
    // Une graine par requête serveur (tirée dans l'init de `useState`, jamais au rendu), transmise au client par l'état Nuxt :
    // SSR et hydratation tirent les mêmes formats, la visite reste stable, un nouveau chargement en tire d'autres.
    const seed = useState<number>(CATALOG_CARD_SEED_KEY, () => Math.floor(Math.random() * 2 ** 32))

    /*********************************************************
     * Données
     *
     * @description
     * Les deux appels partent AVANT le premier `await` : après lui, `useNuxtApp()` n'a plus de contexte.
     * Les sous-composants n'ont pas de tuile : ils vivent dans la famille de leur parent.
     ********************************************************/
    const [{ data: catalogData }, { data: tilesData }] = await Promise.all([
        useReferenceCatalog<ICatalogEntry>(kind),
        useReferenceCategoryTiles(kind)
    ])

    const entries = computed(() => ((catalogData.value ?? []) as ICatalogEntry[]).filter(entry => !entry.parentSlug))

    // La famille d'un composant = ses entrées dont `parentSlug` est lui : la même source que la règle de taille (`familyCount`),
    // donc le nombre affiché ne contredit jamais la carte horizontale qu'il a déclenchée.
    const familyByParent = computed(() => {
        const byParent = new Map<string, string[]>()

        for (const entry of (catalogData.value ?? []) as ICatalogEntry[]) {
            if (entry.parentSlug) byParent.set(entry.parentSlug, [...(byParent.get(entry.parentSlug) ?? []), entry.name])
        }

        return byParent
    })

    /*********************************************************
     * Catégories
     *
     * @description
     * L'ordre, l'icône et le libellé viennent de `doc_category` ; l'effectif est recompté sur les tuiles
     * affichées (sous-composants exclus) pour ne jamais annoncer un nombre que la mosaïque ne montre pas.
     ********************************************************/
    const categories = computed<ICatalogCategory[]>(() => {
        const counts = new Map<string, number>()

        for (const entry of entries.value) {
            if (entry.category) counts.set(entry.category, (counts.get(entry.category) ?? 0) + 1)
        }

        return ((tilesData.value ?? []) as ICatalogCategoryTile[])
            .filter(tile => (counts.get(tile.key) ?? 0) > 0)
            .map(tile => ({
                key: tile.key,
                label: t(tile.labelKey, tile.labelFallback),
                icon: tile.icon || CATALOG_CATEGORY_ICONS[kind],
                count: counts.get(tile.key) ?? 0
            }))
    })

    // L'image d'une entrée API est celle de sa catégorie (les entrées n'ont pas d'illustration propre) : la même que sa tuile de la bande.
    const categoryIcons = computed(() => new Map(categories.value.map(category => [category.key, category.icon])))

    const categoryLabel = (key: string | null): string => categories.value.find(category => category.key === key)?.label ?? key ?? ''

    /*********************************************************
     * Tuiles
     *
     * @description
     * Les tags viennent de l'API (catégorie, capacités) ; sur les composants la catégorie n'est pas redite
     * (la bande l'affiche), sur les listes API elle reste le tag principal. La description n'est jamais
     * inventée : sans texte, la tuile le dit.
     ********************************************************/
    const toTag = (tag: NonNullable<ICatalogEntry['tags']>[number]): ICatalogFilterTag => ({
        facet: tag.type === 'category' ? CATALOG_FILTER_FACET.CATEGORY : CATALOG_FILTER_FACET.CAPABILITY,
        key: tag.key,
        label: tag.type === 'category' ? categoryLabel(tag.key) : t(tag.labelKey, tag.labelFallback)
    })

    // Le tirage porte sur TOUTES les entrées, pas sur les visibles : filtrer ne change le format d'aucune carte.
    const draws = computed(() => drawCardFormats(
        entries.value.map(entry => ({ slug: entry.slug, shapes: entry.tileShapes ?? ['square'] })),
        seed.value,
        CATALOG_SHAPE_WEIGHTS
    ))

    const toTile = (entry: ICatalogEntry): ICatalogTile => {
        const draw = draws.value.get(entry.slug)
        const category = entry.category ?? null
        const description = entry.descriptionFallback ? t(entry.descriptionKey ?? '', entry.descriptionFallback) : null
        const tags = (entry.tags ?? []).filter(tag => kind !== 'component' || tag.type !== 'category').map(toTag)
        const family = familyByParent.value.get(entry.slug) ?? []
        const values = entry.values ?? []
        const nature = kind === 'type' ? t(entry.kind === 'enum' ? 'types.kind.enum' : 'types.kind.type', entry.kind === 'enum' ? 'enum' : 'type') : null

        return {
            slug: entry.slug,
            name: entry.name,
            to: `${ CATALOG_INDEX_ROUTES[kind] }/${ entry.slug }`,
            icon: kind === 'component' ? catalogIcon(kind, entry.slug) : categoryIcons.value.get(category ?? '') ?? CATALOG_CATEGORY_ICONS[kind],
            category,
            categoryLabel: category ? categoryLabel(category) : '',
            pastel: CATALOG_CATEGORY_PASTEL[category ?? ''] ?? CATALOG_PASTEL_FALLBACK,
            description,
            cols: draw?.shape === 'horizontal' ? 2 : 1,
            rows: draw?.shape === 'vertical' ? 2 : 1,
            tags,
            family,
            usedBy: (entry.usedBy ?? []).slice(0, CATALOG_TILE_MAX_LISTED).map(user => ({ slug: user.slug, name: user.name, icon: catalogIcon('component', user.slug) })),
            usedByIcons: [...new Set((entry.usedBy ?? []).map(user => catalogComponentIcon(user.slug)).filter((icon): icon is string => icon !== null))].slice(0, CATALOG_TILE_MAX_USER_ICONS),
            usedBySlugs: (entry.usedBy ?? []).map(user => user.slug),
            usedByCount: entry.usedByComponentCount ?? entry.usedBy?.length ?? 0,
            values: values.slice(0, CATALOG_TILE_MAX_LISTED * 2),
            valuesCount: entry.valueCount ?? values.length,
            variantsCount: entry.previewVariantCount ?? 0,
            variants: (entry.previewVariants ?? []).map(variant => variant.label),
            nature,
            haystack: normalizeSearch([entry.name, description ?? '', categoryLabel(category), ...tags.map(tag => tag.label), ...family, ...values].join(' '))
        }
    }

    const tiles = computed(() => entries.value.map(toTile))

    /*********************************************************
     * Filtres
     *
     * @description
     * L'URL est la seule source de vérité : chaque changement remplace l'entrée d'historique,
     * sans défilement, et un retour arrière rejoue l'état précédent.
     ********************************************************/
    const filters = computed<ICatalogFilters>(() => ({
        query: readText(route.query[CATALOG_QUERY_KEY.QUERY]),
        categories: readList(route.query[CATALOG_QUERY_KEY.CATEGORY]),
        capabilities: readList(route.query[CATALOG_QUERY_KEY.CAPABILITY]),
        uses: readText(route.query[CATALOG_QUERY_KEY.USES])
    }))

    const writeFilters = (next: ICatalogFilters) => {
        const query = { ...route.query }
        const assign = (key: CATALOG_QUERY_KEY, value: string) => {
            if (value) query[key] = value
            else delete query[key]
        }

        assign(CATALOG_QUERY_KEY.QUERY, next.query)
        assign(CATALOG_QUERY_KEY.CATEGORY, next.categories.join(','))
        assign(CATALOG_QUERY_KEY.CAPABILITY, next.capabilities.join(','))
        assign(CATALOG_QUERY_KEY.USES, next.uses)

        // Le changement d'état (filtres, recherche) est animé par une View Transition : sortie, entrée, déplacement et changement de taille des cartes.
        // Sur une très longue liste (le total, car le retour à la liste entière est l'état le plus lourd) la transition coûte plus qu'elle n'apporte : mise à jour immédiate.
        return runViewTransition(() => router.replace({ query }), entries.value.length <= VIEW_TRANSITION_MAX_ANIMATED_TILES)
    }

    const toggle = (list: string[], key: string) => (list.includes(key) ? list.filter(item => item !== key) : [...list, key])

    const setQuery = (query: string) => writeFilters({ ...filters.value, query })
    const toggleCategory = (key: string) => writeFilters({ ...filters.value, categories: toggle(filters.value.categories, key) })

    const setUses = (uses: string) => writeFilters({ ...filters.value, uses })

    const toggleTag = (tag: ICatalogFilterTag) => {
        if (tag.facet === CATALOG_FILTER_FACET.COMPONENT) return setUses('')
        if (tag.facet === CATALOG_FILTER_FACET.CATEGORY) return toggleCategory(tag.key)

        return writeFilters({ ...filters.value, capabilities: toggle(filters.value.capabilities, tag.key) })
    }

    const clear = () => writeFilters({ query: filters.value.query, categories: [], capabilities: [], uses: '' })

    /*********************************************************
     * Résultat
     ********************************************************/
    const visibleTiles = computed(() => filterTiles(tiles.value, filters.value))

    const allTags = computed(() => new Map<string, ICatalogFilterTag>(tiles.value.flatMap(tile => tile.tags.map(tag => [`${ tag.facet }:${ tag.key }`, tag] as [string, ICatalogFilterTag]))))

    /*********************************************************
     * « Lié à … »
     *
     * @description
     * Les composants qui emploient au moins une entrée de la liste, dans l'ordre alphabétique : la fin de la
     * phrase de recherche. Vide pour les listes sans `used_by` (composants, utils…), qui n'ont pas cette fin.
     ********************************************************/
    const usesOptions = computed<ICatalogUsesOption[]>(() => {
        const names = new Map<string, string>()

        for (const entry of entries.value) {
            for (const user of entry.usedBy ?? []) names.set(user.slug, user.name)
        }

        return [...names].map(([value, title]) => ({ title, value })).sort((a, b) => a.title.localeCompare(b.title))
    })

    const activeFilters = computed<ICatalogFilterTag[]>(() => [
        ...filters.value.categories.map(key => ({ facet: CATALOG_FILTER_FACET.CATEGORY, key, label: categoryLabel(key) })),
        ...filters.value.capabilities.map(key => allTags.value.get(`${ CATALOG_FILTER_FACET.CAPABILITY }:${ key }`) ?? { facet: CATALOG_FILTER_FACET.CAPABILITY, key, label: key }),
        ...(filters.value.uses ? [{ facet: CATALOG_FILTER_FACET.COMPONENT, key: filters.value.uses, label: t('catalog_index.linked_to_tag', 'Linked to {name}', { name: usesOptions.value.find(option => option.value === filters.value.uses)?.title ?? filters.value.uses }) }] : [])
    ])

    const activeKeys = computed(() => [...filters.value.categories, ...filters.value.capabilities])
    const hasFilters = computed(() => activeFilters.value.length > 0 || filters.value.query.trim().length > 0)

    return {
        tiles,
        visibleTiles,
        categories,
        filters,
        activeFilters,
        activeKeys,
        hasFilters,
        total: computed(() => entries.value.length),
        setQuery,
        setUses,
        usesOptions,
        toggleCategory,
        toggleTag,
        clear
    }
}
