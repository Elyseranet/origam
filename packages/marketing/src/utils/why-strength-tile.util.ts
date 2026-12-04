import type { ICatalogTile } from '~/interfaces/catalog-index.interface'
import type { IWhyStrengthView } from '~/interfaces/why-origam.interface'

/**
 * Une force de /why-origam sous la forme d'une tuile de `CatalogTile` (#1648) : seuls le texte, la teinte et le format
 * comptent, le reste d'une entrée de catalogue (tags, famille, variantes, valeurs…) est vide.
 */
export function strengthToTile (view: IWhyStrengthView): ICatalogTile {
    return {
        slug: view.id,
        name: view.title,
        to: '',
        icon: '',
        category: null,
        categoryLabel: view.eyebrow,
        pastel: view.pastel,
        description: view.description,
        cols: view.shape === 'wide' ? 2 : 1,
        rows: view.shape === 'tall' ? 2 : 1,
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
        featured: view.highlight
    }
}
