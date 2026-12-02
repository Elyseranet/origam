import { computed } from 'vue'
import { MDI_ICONS } from 'origam/enums'
import type { ComputedRef } from 'vue'

import { useCatalogNeighbours } from '~/composables/useApiReference'
import { useLocaleHref } from '~/composables/useLocaleHref'
import { useT } from '~/composables/useT'

import { CATALOG_CATEGORIES } from '~/consts/catalog-category.const'
import { CATALOG_NEIGHBOUR_DIRECTION } from '~/enums/catalog-neighbour-direction.enum'

import type { ICatalogPrevNextCellView, ICatalogPrevNextProps } from '~/interfaces/catalog-detail-nav.interface'
import type { ICatalogNeighbourCard } from '~/interfaces/catalog-neighbours.interface'

/**
 * Cellules précédent / suivant d'une fiche (voisins de l'index, lus au serveur)
 * ou d'une liste (catégorie voisine dans l'ordre du catalogue) (#1700).
 *
 * Une seule forme de cellule pour les deux : le composant ne sait pas d'où elle vient.
 */
export function useCatalogPrevNext (props: ICatalogPrevNextProps): {
    label: ComputedRef<string>
    prev: ComputedRef<ICatalogPrevNextCellView | null>
    next: ComputedRef<ICatalogPrevNextCellView | null>
    links: ComputedRef<Array<{ rel: string; href: string }>>
} {
    const { t, locale } = useT()
    const { localeHref } = useLocaleHref()

    const slug = computed(() => props.slug ?? null)
    const isList = computed(() => !props.slug)

    const { data: neighbours } = useCatalogNeighbours(props.kind, slug)

    const route = computed(() => CATALOG_CATEGORIES.find(item => item.kind === props.kind)?.route ?? '')
    const featuresLabel = computed(() => t('nav.sections.features', 'Features'))

    const hintOf = (direction: `${CATALOG_NEIGHBOUR_DIRECTION}`) => (
        direction === CATALOG_NEIGHBOUR_DIRECTION.PREV ? t('catalog_nav.previous', 'Previous') : t('catalog_nav.next', 'Next')
    )

    const cellOf = (
        direction: `${CATALOG_NEIGHBOUR_DIRECTION}`,
        part: { href: string; name: string; category: string | null; isOtherCategory: boolean; description: string }
    ): ICatalogPrevNextCellView => {
        const hint = hintOf(direction)
        const where = part.category ?? ''
        const ariaLabel = part.isOtherCategory
            ? t('catalog_nav.link_label_other', '{direction}: {name}, other category, {category}', { direction: hint, name: part.name, category: where })
            : t('catalog_nav.link_label', '{direction}: {name}, {category}', { direction: hint, name: part.name, category: where })

        const icon = direction === CATALOG_NEIGHBOUR_DIRECTION.PREV ? MDI_ICONS.ARROW_LEFT : MDI_ICONS.ARROW_RIGHT

        return { direction, hint, icon, ariaLabel, ...part }
    }

    const fromCard = (direction: `${CATALOG_NEIGHBOUR_DIRECTION}`, card: ICatalogNeighbourCard | null | undefined): ICatalogPrevNextCellView | null => {
        if (!card) return null

        return cellOf(direction, {
            href: localeHref(`${route.value}/${card.slug}`),
            name: card.name,
            category: card.category,
            isOtherCategory: card.category !== (neighbours.value?.category ?? null),
            description: card.descriptionKey ? t(card.descriptionKey, card.descriptionFallback ?? '') : (card.descriptionFallback ?? '')
        })
    }

    const fromCategory = (direction: `${CATALOG_NEIGHBOUR_DIRECTION}`, offset: number): ICatalogPrevNextCellView | null => {
        const at = CATALOG_CATEGORIES.findIndex(item => item.kind === props.kind)
        const item = at < 0 ? undefined : CATALOG_CATEGORIES[at + offset]

        if (!item) return null

        return cellOf(direction, {
            href: localeHref(item.route),
            name: t(item.labelKey, item.labelFallback),
            category: featuresLabel.value,
            isOtherCategory: false,
            description: t(item.introKey, item.introFallback)
        })
    }

    const prev = computed(() => (isList.value
        ? fromCategory(CATALOG_NEIGHBOUR_DIRECTION.PREV, -1)
        : fromCard(CATALOG_NEIGHBOUR_DIRECTION.PREV, neighbours.value?.prev)))

    const next = computed(() => (isList.value
        ? fromCategory(CATALOG_NEIGHBOUR_DIRECTION.NEXT, 1)
        : fromCard(CATALOG_NEIGHBOUR_DIRECTION.NEXT, neighbours.value?.next)))

    /** « dans les composants » sur une fiche ; « dans les fonctionnalités » sur une liste, qui parcourt les catégories. */
    const label = computed(() => {
        const category = CATALOG_CATEGORIES.find(item => item.kind === props.kind)
        const scope = isList.value || !category ? featuresLabel.value : t(category.labelKey, category.labelFallback)

        return t('catalog_nav.prev_next_label', 'Previous and next in {name}', { name: scope.toLocaleLowerCase(locale.value) })
    })

    /** Les `<link rel>` du `head` : ceux de prev / next, comme les liens de la page. */
    const links = computed(() => [prev.value, next.value]
        .filter((cell): cell is ICatalogPrevNextCellView => cell !== null)
        .map(cell => ({ rel: cell.direction, href: cell.href })))

    return { label, prev, next, links }
}
