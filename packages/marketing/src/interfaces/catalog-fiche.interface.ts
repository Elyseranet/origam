import type { ComputedRef } from 'vue'
import type { TCatalogFicheRhythm } from '~/types/catalog-fiche.type'

/** Une entrée du sommaire : l'id de la bande et son libellé. */
export interface ICatalogFicheSection {
    id: string
    label: string
}

export interface ICatalogFicheProps {
    /** Les bandes de la fiche, dans l'ordre de la page. Moins de trois : ni sommaire ni rail. */
    sections: ICatalogFicheSection[]
    /** Catégorie de la fiche (composant, type…) : suffixe des `data-cy` du sommaire. */
    category: string
}

export interface ICatalogFicheSlots {
    default?: () => unknown
}

/** Fourni par `CatalogFiche`, lu par `CatalogBand`. */
export interface ICatalogFicheContext {
    rhythm: ComputedRef<TCatalogFicheRhythm>
    hasToc: ComputedRef<boolean>
}

export interface ICatalogTocProps {
    sections: ICatalogFicheSection[]
    category: string
}

export interface ICatalogBandProps {
    /** `id` de la bande, repris du sommaire. */
    id: string
    eyebrow: string
    title: string
    lead?: string
}

export interface ICatalogBandSlots {
    default?: () => unknown
}
