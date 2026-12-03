import type { TReferenceKind } from '../types/api-reference.type'

/** Une catégorie du catalogue. */
export interface ICatalogCategory {
    /** Catégorie du catalogue, telle que l'API la nomme. */
    kind: TReferenceKind
    /** Route de l'index de la catégorie, sans préfixe de locale. */
    route: string
    /** Nom complet de la catégorie. */
    labelKey: string
    labelFallback: string
    /** Introduction de la page d'index : la même clé que la page affiche sous son titre. */
    introKey: string
    introFallback: string
}
