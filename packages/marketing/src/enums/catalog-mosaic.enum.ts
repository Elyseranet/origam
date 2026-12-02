/** Origine d'un filtre actif : une catégorie ou une capacité. */
export enum CATALOG_FILTER_FACET {
    CATEGORY = 'category',
    CAPABILITY = 'capability'
}

/** Paramètres d'URL de l'état de filtrage (`?categorie=…&tag=…&q=…`) ; `tag` porte les capacités. */
export enum CATALOG_QUERY_KEY {
    CATEGORY = 'categorie',
    CAPABILITY = 'tag',
    QUERY = 'q'
}
