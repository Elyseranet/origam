/** Un fait étiqueté de la fiche d'identité (§5.2-A) : nature, valeurs, références, import. */
export interface ICatalogFact {
    label: string
    value: string
    /** Valeur à composer en monospace (un chemin d'import, par exemple). */
    code?: boolean
}

export interface ICatalogDefinitionProps {
    /** Ce que c'est, en une phrase ÉCRITE (la description de la fiche). Vide : la bande dit « Pas encore documenté ». */
    summary?: string
    /** Rangée de faits étiquetés sous la phrase. */
    facts: ICatalogFact[]
    /** Déclaration TypeScript, proposée repliée sous les faits. */
    code?: string
    /** `data-cy` du repli de la déclaration. */
    dataCy: string
}
