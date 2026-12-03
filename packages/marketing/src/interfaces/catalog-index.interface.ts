import type { ICatalogAirTile } from '~/interfaces/catalog-air.interface'
import type { IComponentPreviewVariant } from '~/interfaces/components-catalog.interface'
import type { CATALOG_FILTER_FACET } from '~/enums/catalog-mosaic.enum'
import type { ICatalogEntryExtras } from '~/interfaces/catalog-tile.interface'
import type { TCatalogCardShape, TCatalogPastel, TCatalogTileSpan } from '~/types/catalog-tile.type'
import type { TReferenceKind } from '~/types/api-reference.type'

/**
 * Une entrée de liste telle que l'API la renvoie : socle commun aux 8 familles (`slug`, `name`, description), les champs de la
 * mosaïque (`ICatalogEntryExtras`) et ceux propres à une famille, tous optionnels.
 */
export interface ICatalogEntry extends Partial<ICatalogEntryExtras> {
    slug: string
    name: string
    descriptionKey?: string
    descriptionFallback?: string | null
    /** `enum` ou `type` pour /types. */
    kind?: string
    parentSlug?: string
    family?: Array<{ slug: string, name: string }>
    /** Composants qui emploient l'entrée, distincts. */
    usedBy?: Array<{ slug: string, name: string }>
    /** Premières valeurs documentées. */
    values?: string[]
    previewVariants?: IComponentPreviewVariant[]
}

/** Ce que la donnée dit d'une entrée pour le tirage de son format. */
export interface ICatalogCardDrawInput {
    slug: string
    /** Formats possibles (`square` toujours possible). */
    shapes: TCatalogCardShape[]
}

/** Le format tiré pour une entrée. */
export interface ICatalogCardDraw {
    shape: TCatalogCardShape
}

/** Une catégorie prête à s'afficher : tuile de la bande ou tag. */
export interface ICatalogCategory {
    key: string
    label: string
    /** Classe d'icône aquarelle (`og-g-…` / `og-c-…`). */
    icon: string
    /** Entrées de la liste dans cette catégorie. */
    count: number
}

/** Un filtre cliquable : sur une tuile, un clic l'ajoute ; actif, un clic le retire. */
export interface ICatalogFilterTag {
    facet: `${CATALOG_FILTER_FACET}`
    key: string
    label: string
}

/** Un composant qui emploie l'entrée, montré par son aquarelle. */
export interface ICatalogUsedBy {
    slug: string
    name: string
    icon: string
}

/** Une entrée prête à s'afficher en tuile. */
export interface ICatalogTile {
    slug: string
    name: string
    to: string
    icon: string
    category: string | null
    /** Libellé traduit de la catégorie (vide sans catégorie). */
    categoryLabel: string
    /** Teinte du point de la carte. */
    pastel: TCatalogPastel
    /** Texte déjà résolu ; `null` quand l'entrée n'est pas documentée. */
    description: string | null
    cols: TCatalogTileSpan
    rows: TCatalogTileSpan
    tags: ICatalogFilterTag[]
    family: string[]
    usedBy: ICatalogUsedBy[]
    /** Slug de TOUS les composants qui l'emploient (`usedBy` n'en montre que quelques-uns). */
    /** Aquarelles distinctes des composants qui l'emploient (celles qui existent), pour la planche d'une liste API. */
    usedByIcons: string[]
    usedBySlugs: string[]
    usedByCount: number
    values: string[]
    valuesCount: number
    /** Variantes documentées (total) et leurs premiers noms. */
    variantsCount: number
    variants: string[]
    /** Pastille de nature (« enum », « type »…) ; `null` quand la liste n'en distingue pas. */
    nature: string | null
    /** Texte minuscule et sans accent sur lequel la recherche porte. */
    haystack: string
}

/** L'état de filtrage, tel que l'URL le porte : catégories (OU entre elles) et capacités (ET entre elles). */
export interface ICatalogFilters {
    query: string
    categories: string[]
    capabilities: string[]
    /** Slug du composant auquel l'entrée doit être liée (`used_by`) ; vide : n'importe lequel. */
    uses: string
}

export interface ICatalogIndexLayoutProps {
    kind: TReferenceKind
    /** Titre du `h1` (déjà traduit). */
    title: string
    /** Introduction sous le titre (déjà traduite). */
    intro: string
    /** Libellé de la page courante dans le fil d'Ariane. */
    current: string
    /** `id` du `h1`. */
    titleId: string
    /** Préfixe des `data-cy` de la page (`components`, `consts`…). */
    dataCy: string
    /** Remplissage du champ de la phrase (« un nom, un usage… »). */
    placeholder: string
    /** Légende du sceau (« familles de composants »). */
    sealCaption: string
    /** Titre de l'état « aucun résultat » ; sa description est commune aux 8 listes. */
    emptyTitle: string
}

export interface ICatalogIndexLayoutSlots {}

export interface ICatalogUsesOption {
    title: string
    value: string
}

export interface ICatalogSearchPhraseProps {
    modelValue: string
    placeholder: string
    dataCy: string
    /** Composant auquel l'entrée est liée (slug) ; vide : n'importe lequel. */
    uses: string
    /** Composants proposés ; vide, la fin de la phrase (« lié à … ») n'est pas rendue. */
    usesOptions: ICatalogUsesOption[]
}

export interface ICatalogSearchPhraseEmits {
    (e: 'update:modelValue', value: string): void
    (e: 'update:uses', value: string): void
}

export interface ICatalogCategoryBandProps {
    categories: ICatalogCategory[]
    selected: string[]
    kind: TReferenceKind
    dataCy: string
}

export interface ICatalogCategoryBandEmits {
    (e: 'toggle', key: string): void
}

export interface ICatalogActiveFiltersProps {
    /** Filtres actifs, un tag plein chacun. */
    filters: ICatalogFilterTag[]
    kind: TReferenceKind
    shown: number
    total: number
    dataCy: string
}

export interface ICatalogActiveFiltersEmits {
    (e: 'remove', tag: ICatalogFilterTag): void
    (e: 'clear'): void
}

export interface ICatalogMosaicProps {
    tiles: ICatalogTile[]
    kind: TReferenceKind
    dataCy: string
    activeTags: string[]
}

/** Une entrée du rendu de la mosaïque : une carte, ou une tuile d'air avec ses cases explicites (hors une colonne). */
export interface ICatalogMosaicEntry {
    key: string
    tile?: ICatalogTile
    air?: ICatalogAirTile
    column?: string
    row?: string
}

export interface ICatalogMosaicEmits {
    (e: 'tag', tag: ICatalogFilterTag): void
}

export interface ICatalogTileProps {
    tile: ICatalogTile
    kind: TReferenceKind
    dataCy: string
    /** Mosaïque à une colonne : la taille devient de la richesse du contenu. */
    compact: boolean
    activeTags: string[]
    /** Carte hors catalogue : le nom n'est pas un lien, ni survol ni troncature du texte. */
    plain?: boolean
    /** Mise en avant : fond pastel et branche de cerisier. */
    highlight?: boolean
}

/** `plate` : le contenu de la planche (carte horizontale ou verticale), à la place de l'aquarelle du composant. */
export interface ICatalogTileSlots {
    plate?: () => unknown
}

export interface ICatalogTileEmits {
    (e: 'tag', tag: ICatalogFilterTag): void
}

export interface ICatalogIndexEmptyProps {
    title: string
    description: string
    dataCy: string
}
