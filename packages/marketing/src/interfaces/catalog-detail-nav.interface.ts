/**
 * Props des blocs de navigation des fiches de détail du catalogue (#1032).
 */

import type { TReferenceKind } from '../types/api-reference.type'
import type { CATALOG_NEIGHBOUR_DIRECTION } from '../enums/catalog-neighbour-direction.enum'
import type { ICatalogNeighbourLink } from './catalog-neighbours.interface'

/** Fil d'Ariane d'une page du catalogue : Accueil › Fonctionnalités › catégorie (menu) › [parent] › entrée courante. */
export interface ICatalogBreadcrumbProps {
    kind: TReferenceKind
    /** Nom de l'entrée lue ; absent sur la liste, où la catégorie est la page courante. */
    name?: string
    /** Composant parent, pour un composant membre de famille. */
    parent?: ICatalogNeighbourLink | null
}

/** Blocs qui lisent `useCatalogNeighbours` : la catégorie et le slug suffisent. */
export interface ICatalogDetailNavProps {
    kind: TReferenceKind
    slug: string
}

/** Navigation précédent / suivant : une fiche (`slug`) ou la liste d'une catégorie (sans `slug`). */
export interface ICatalogPrevNextProps {
    kind: TReferenceKind
    slug?: string
}

/** Une cellule précédent / suivant, prête à rendre (#1700). */
export interface ICatalogPrevNextCellView {
    direction: `${CATALOG_NEIGHBOUR_DIRECTION}`
    href: string
    name: string
    /** Groupe du voisin ; `null` quand il n'en a pas. */
    category: string | null
    /** Vrai quand le voisin est d'un autre groupe que la page lue : la cellule le dit. */
    isOtherCategory: boolean
    /** Description courte ; vide quand le voisin n'en a pas. */
    description: string
    hint: string
    icon: string
    /** Nom accessible complet de l'unique lien de la cellule. */
    ariaLabel: string
}

/** Les blocs de navigation n'émettent rien et n'exposent aucun slot. */
export interface ICatalogDetailNavEmits {}

export interface ICatalogDetailNavSlots {}
