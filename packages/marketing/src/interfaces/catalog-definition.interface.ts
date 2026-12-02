export interface ICatalogDefinitionProps {
    /** Ce que c'est, en une phrase composée depuis les données de la fiche (§5.2-A). */
    summary: string
    /** Déclaration TypeScript, proposée repliée sous le résumé. */
    code?: string
    /** `data-cy` du repli de la déclaration. */
    dataCy: string
}
