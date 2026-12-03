import type { TReferenceKind } from '../types/api-reference.type'

/** Un tag de l'en-tête d'une fiche : sa catégorie, son genre ou son statut (#1700). */
export interface ICatalogFicheTag {
    /** Identifiant stable, suffixe du `data-cy` (`category`, `kind`, `status`). */
    key: string
    label: string
    /** Le statut porte un point vert avant son texte. */
    isStatus?: boolean
}

export interface ICatalogFicheMetaProps {
    kind: TReferenceKind
    slug: string
    tags: ICatalogFicheTag[]
    /** Lien vers le source ; absent, pas de bouton. */
    sourceUrl?: string
    sourceLabel: string
    /** Nom accessible du groupe de liens externes. */
    linksLabel: string
    /** Ligne d'import vérifiée par le serveur ; `null`, pas de bloc. */
    importStatement?: string | null
}

/** `default` : actions propres à une catégorie (signature d'une directive), à la suite du bouton Source. */
export interface ICatalogFicheMetaSlots {
    default?: () => unknown
}
