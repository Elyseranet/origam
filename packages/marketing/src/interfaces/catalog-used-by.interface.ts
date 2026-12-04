/** Une référence de la bande « Utilisé par » (§5.3) : qui, et à quel titre. */
export interface ICatalogUsedByRef {
    /** Identifiant stable de la ligne (suffixe du `data-cy`). */
    key: string
    name: string
    /** Lien vers la fiche du consommateur ; absent quand il n'en a pas. */
    to?: string
    /** Contexte lisible, en clair (« composant », « prop »…). */
    context?: string
    /** Valeur du contexte à composer en monospace (le nom de la prop). */
    contextCode?: string
}

export interface ICatalogUsedByProps {
    entries: ICatalogUsedByRef[]
    /** Préfixe des `data-cy` : `type`, `enum`, `interface`, `const`. */
    prefix: string
}
