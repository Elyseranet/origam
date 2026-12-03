import type { TWhyParams, TWhyPastel, TWhyTileShape } from '~/types/why-origam.type'

export interface IStrength {
    id: string
    /** Étiquette courte au-dessus du titre (le point pastel porte la couleur). */
    eyebrowKey: string
    eyebrowFallback: string
    shape: TWhyTileShape
    pastel: TWhyPastel
    /** Mise en avant : fond pastel et branche de cerisier. */
    highlight?: boolean
    /** Chiffre du sceau de la carte, calculé au build. */
    plateValue?: number
    /** Ou mot du sceau, traduit. */
    plateKey?: string
    plateFallback?: string
    titleKey: string
    titleParams?: TWhyParams
    descriptionKey: string
    descriptionParams?: TWhyParams
}

export interface IUseCase {
    icon: string
    titleKey: string
    descriptionKey: string
    descriptionParams?: TWhyParams
    fits: boolean
}

export interface IWeakness {
    icon: string
    titleKey: string
    descriptionKey: string
}

export interface IWhyStrengthTileProps {
    strength: IStrength
}
