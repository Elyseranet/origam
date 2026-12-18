import type { TReferenceKind } from '../types/api-reference.type'

/** Un lien vers une fiche du catalogue. */
export interface ICatalogNeighbourLink {
    slug: string
    name: string
}

/** Un voisin prev / next : de quoi composer sa cellule (#1700) — son groupe d'index et sa description courte. */
export interface ICatalogNeighbourCard extends ICatalogNeighbourLink {
    /** Groupe d'index du voisin (`domain` pour un composable) ; `null` hors groupe. */
    category: string | null
    /** Clé et repli de sa description : la page les traduit, le serveur ne connaît pas la locale. */
    descriptionKey: string | null
    descriptionFallback: string | null
}

/** Les entrées d'UNE autre catégorie qui touchent la fiche lue. */
export interface ICatalogRelatedGroup {
    kind: TReferenceKind
    entries: ICatalogNeighbourLink[]
}

/**
 * Réponse de `GET /api/reference/neighbours/:kind/:slug`.
 *
 * `prev` / `next` suivent l'ordre de l'INDEX de la catégorie ; `related` ne
 * contient que des relations STOCKÉES (jamais déduites du nom). `category` est
 * le groupe d'index de la fiche lue : il sert à reconnaître un voisin d'un
 * autre groupe.
 */
export interface ICatalogNeighbours {
    category: string | null
    prev: ICatalogNeighbourCard | null
    next: ICatalogNeighbourCard | null
    related: ICatalogRelatedGroup[]
}

/** Ligne de `doc_entry` telle que l'ordonnancement du catalogue la lit. */
export interface ICatalogSequenceRow {
    /** Lu pour retrouver le `used_by` de l'entrée (famille effective, #1733). */
    id?: string
    slug: string
    name: string
    category: string | null
    domain: string | null
    parent_slug: string | null
    description_key: string | null
    description_fallback: string | null
}

/** Une entrée de l'encart « même sujet », prête à rendre (#1172). */
export interface ICatalogRelatedEntryView extends ICatalogNeighbourLink {
    href: string
}

/** Une entrée telle que `<origam-list :items>` la rend : les props de son `<origam-list-item>`. */
export interface ICatalogRelatedItemView {
    title: string
    href: string
    rounded: string
    fontSize: string
    'data-cy': string
}

/** Une ligne de l'encart « même sujet » : une catégorie, ses entrées, son repli (#1172). */
export interface ICatalogRelatedGroupView {
    kind: TReferenceKind
    label: string
    /** Id du titre `h3` de la ligne, qui nomme la liste de ses entrées. */
    labelId: string
    /** Id de la liste des entrées, que le bouton de repli contrôle. */
    listId: string
    count: string
    entries: ICatalogRelatedEntryView[]
    items: ICatalogRelatedItemView[]
    /** Vrai au-delà de `CATALOG_RELATED_LIMIT` entrées : la ligne porte un bouton de repli. */
    isCollapsible: boolean
    isOpen: boolean
    toggleLabel: string
    toggleIcon: string
}

export interface IResolvedTarget {
    kind: string
    slug: string
    name: string
}
