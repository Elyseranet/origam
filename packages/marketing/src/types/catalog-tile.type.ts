/** Nombre de cases occupées par une tuile de la mosaïque, en largeur ou en hauteur. */
export type TCatalogTileSpan = 1 | 2

/** Teinte pastel d'une carte mise en avant ; elle suit la catégorie. */
export type TCatalogPastel = 'sakura' | 'lavande' | 'ciel' | 'abricot' | 'matcha'

/** Ce qu'une fiche documente en plus de sa définition, exposé comme tag filtrable. */
export type TCatalogCapability = 'events' | 'keyboard' | 'tokens'

/** Nature d'un tag de tuile : la catégorie de la fiche ou l'une de ses capacités. */
export type TCatalogTagType = 'category' | 'capability'
