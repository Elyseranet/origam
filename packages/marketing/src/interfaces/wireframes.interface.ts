import type { TCatalogCardShape, TCatalogPastel } from '~/types/catalog-tile.type'

export interface IWireframeLayout {
    id: string
    icon: string
    titleKey: string
    titleFallback: string
    descriptionKey: string
    descriptionFallback: string
    components: string[]
    /** Formats que la tuile PEUT porter ; le tirage (graine serveur) en choisit un. Jamais `square` : l'aperçu est la preuve. */
    shapes: TCatalogCardShape[]
    pastel: TCatalogPastel
    /** Mise en avant : pastel et cerisier de la tuile d'air, derrière le contenu. */
    featured?: boolean
}

export interface IWireframePreviewProps {
    /** Identifiant d'une mise en page de `WIREFRAMES`. */
    id: string
}
