import type { TCatalogCapability, TCatalogCardShape, TCatalogTagType } from '../types/catalog-tile.type'

/**
 * Ce qu'une entrée PEUT être. Le format réel est tiré au rendu, à partir d'une graine (`drawCardFormats`) : la donnée
 * ne dit que les formats possibles, jamais celui qui s'affiche.
 */
export interface ICatalogTileSize {
    /** Formats possibles, `square` toujours inclus : une carte sans image n'invente jamais de planche. */
    tileShapes: TCatalogCardShape[]
    /** Peut être mise en avant : elle a une aquarelle, donc peut tomber en horizontal. */
    highlightable: boolean
}

/** Mesures dont dépend la taille d'une tuile de composant. */
export interface IComponentTileInput {
    /** Le composant a son aquarelle `og-c-*` (alias compris) : sans elle, la carte est carrée, texte seul. */
    hasWatercolor: boolean
}

/** Mesures dont dépend la taille d'une tuile d'une liste API. */
export interface IApiTileInput {
    /** Composants DISTINCTS qui utilisent l'entrée (relation `used_by`, doublons écartés). */
    usedByComponentCount: number
}

/** Un tag filtrable posé sur une tuile. */
export interface ICatalogTag {
    type: TCatalogTagType
    /** Valeur du filtre : la catégorie brute, ou la clé de capacité. */
    key: string
    labelKey: string
    labelFallback: string
}

/**
 * Champs ajoutés à chaque entrée de `GET /api/reference/:kind` pour la mosaïque.
 * `category` est la catégorie EFFECTIVE (celle des composables est dérivée,
 * cf. `resolveComposableCategory`).
 */
export interface ICatalogEntryExtras extends ICatalogTileSize {
    category: string
    /** Composants distincts qui utilisent l'entrée ; 0 pour les familles sans `used_by`. */
    usedByComponentCount: number
    /** Valeurs documentées ; 0 si l'entrée n'en a pas. */
    valueCount: number
    /** Sous-composants (composants seulement, 0 sinon). */
    familyCount: number
    /** Aperçus de variantes (composants seulement, 0 sinon). */
    previewVariantCount: number
    capabilities: TCatalogCapability[]
    tags: ICatalogTag[]
    /** Composants (4 max, ordre de la base) : aperçus de `kind_extra.previewVariants` ; [] sinon. */
    previewVariants: unknown[]
    /** Premières valeurs documentées (12 max) ; `valueCount` reste le total. */
    values: string[]
    /** Composants distincts qui utilisent l'entrée, liste complète triée par nom. */
    usedBy: ICatalogComponentRef[]
}

/** Un composant cité par `used_by`. */
export interface ICatalogComponentRef {
    slug: string
    name: string
}

/** Une tuile de catégorie, issue de `doc_category` : `GET /api/reference/category-tiles/:kind`. */
export interface ICatalogCategoryTile {
    /** Valeur à comparer à `entry.category`. */
    key: string
    labelKey: string
    labelFallback: string
    /** Classe d'icône aquarelle (`og-c-*` ou `og-g-*`). */
    icon: string
    position: number
    /** Entrées non orphelines de la catégorie. */
    count: number
}

/** Une ligne de `doc_category` à écrire. */
export interface ICatalogCategoryRow {
    kind: string
    key: string
    label_key: string
    label_fallback: string
    icon: string
    position: number
}

/** Une relation `used_by` telle que la base la stocke. */
export interface IUsedByRelation {
    to_kind: string | null
    to_slug: string | null
    to_name: string | null
}

/** Mesures lues en base pour une entrée, avant d'en tirer taille, capacités et tags. */
export interface ICatalogMeasures {
    kindExtra: unknown
    hasEmits: boolean
    familyCount: number
    usedByComponentCount: number
    valueCount: number
    values: string[]
    usedBy: ICatalogComponentRef[]
}
