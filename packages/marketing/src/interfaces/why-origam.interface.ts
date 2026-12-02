import type { TWhyParams } from '~/types/why-origam.type'

export interface IStrength {
    icon: string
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
