import type { IComponentPreviewVariant } from '~/interfaces/components-catalog.interface'
import type { CATALOG_FILTER_FACET } from '~/enums/catalog-mosaic.enum'
import type { ICatalogEntryExtras } from '~/interfaces/catalog-tile.interface'
import type { TCatalogTileSpan } from '~/types/catalog-tile.type'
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
    /** Texte déjà résolu ; `null` quand l'entrée n'est pas documentée. */
    description: string | null
    cols: TCatalogTileSpan
    rows: TCatalogTileSpan
    tags: ICatalogFilterTag[]
    family: string[]
    usedBy: ICatalogUsedBy[]
    usedByCount: number
    values: string[]
    valuesCount: number
    previews: IComponentPreviewVariant[]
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

export interface ICatalogSearchPhraseProps {
    modelValue: string
    placeholder: string
    dataCy: string
}

export interface ICatalogSearchPhraseEmits {
    (e: 'update:modelValue', value: string): void
}

export interface ICatalogCategoryBandProps {
    categories: ICatalogCategory[]
    selected: string[]
    kind: TReferenceKind
    dataCy: string
}

export interface ICatalogCategoryBandEmits {
    (e: 'toggle', key: string): void
    (e: 'update:selected', keys: string[]): void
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
}

export interface ICatalogTileEmits {
    (e: 'tag', tag: ICatalogFilterTag): void
}

export interface ICatalogTilePreviewProps {
    slug: string
    variants: IComponentPreviewVariant[]
}

export interface ICatalogIndexEmptyProps {
    title: string
    description: string
    dataCy: string
}
