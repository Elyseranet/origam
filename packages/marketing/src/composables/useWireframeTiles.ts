import { computed } from 'vue'
import { CATALOG_CARD_SEED_KEY, CATALOG_SHAPE_WEIGHTS } from '~/consts/catalog-mosaic.const'
import { WIREFRAME_COMPONENTS_FALLBACK, WIREFRAMES } from '~/consts/wireframes.const'
import { useCatalogColumns } from '~/composables/useCatalogColumns'
import { useT } from '~/composables/useT'
import type { ICatalogTile } from '~/interfaces/catalog-index.interface'
import { drawCardFormats } from '~/utils/catalog-card-draw.util'

/**
 * Les mises en page de /wireframe sous forme de tuiles de la mosaïque du catalogue (#1648).
 *
 * Le format de chaque tuile est tiré de la même graine serveur que les listes du catalogue (`useState`) : SSR et hydratation
 * s'accordent, la visite reste stable. Une mise en page n'a pas de fiche : `to` est vide, la tuile n'est pas un lien.
 */
export function useWireframeTiles () {
    const { t, tn } = useT()
    const { columns } = useCatalogColumns()

    // Avant tout `await` : la graine est la même que celle des listes, un seul tirage par visite.
    const seed = useState<number>(CATALOG_CARD_SEED_KEY, () => Math.floor(Math.random() * 2 ** 32))

    const draws = computed(() => drawCardFormats(
        WIREFRAMES.map(layout => ({ slug: layout.id, shapes: layout.shapes })),
        seed.value,
        CATALOG_SHAPE_WEIGHTS
    ))

    const tiles = computed<ICatalogTile[]>(() => WIREFRAMES.map((layout) => {
        // À une colonne la planche d'une tuile horizontale ne ferait que 118 px : toute tuile devient verticale (planche pleine largeur).
        const shape = columns.value === 1 ? 'vertical' : draws.value.get(layout.id)?.shape

        return {
            slug: layout.id,
            name: t(layout.titleKey, layout.titleFallback),
            to: '',
            icon: layout.icon,
            category: null,
            categoryLabel: '',
            pastel: layout.pastel,
            description: t(layout.descriptionKey, layout.descriptionFallback),
            cols: shape === 'horizontal' ? 2 : 1,
            rows: shape === 'vertical' ? 2 : 1,
            tags: [],
            family: [],
            usedBy: [],
            usedByIcons: [],
            usedBySlugs: [],
            usedByCount: 0,
            values: [],
            valuesCount: 0,
            variantsCount: 0,
            variants: [],
            nature: null,
            haystack: '',
            featured: layout.featured,
            line: {
                label: tn('wireframe.card.components_line', layout.components.length, WIREFRAME_COMPONENTS_FALLBACK),
                items: layout.components.join(', ')
            }
        }
    }))

    return { tiles }
}
