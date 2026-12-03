/** Origine d'un filtre actif : une catégorie, une capacité ou le composant auquel l'entrée est liée. */
export enum CATALOG_FILTER_FACET {
    CATEGORY = 'category',
    CAPABILITY = 'capability',
    COMPONENT = 'component'
}

/** Paramètres d'URL de l'état de filtrage (`?categorie=…&tag=…&q=…`) ; `tag` porte les capacités. */
export enum CATALOG_QUERY_KEY {
    CATEGORY = 'categorie',
    CAPABILITY = 'tag',
    USES = 'lie',
    QUERY = 'q'
}
