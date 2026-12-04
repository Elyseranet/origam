import type { IChangelogHighlight } from '~/interfaces/changelog.interface'

export interface IStabilityVersionParts {
    major: string
    minor: string
    patch: string
}

/** Une mineure de la frise : sa ligne (`2.48`), sa date, ses correctifs, sa rupture éventuelle et sa première note. */
export interface IStabilityMinor {
    line: string
    date: string | null
    patchCount: number
    breaking: boolean
    highlight: IChangelogHighlight | null
}

/** Une partie du numéro, avec la clé de son titre et le paragraphe qui l'explique. */
export interface IStabilityAnatomyPart {
    key: 'major' | 'minor' | 'patch'
    titleKey: string
    titleFallback: string
    textKey: string
    pastel: 'lavande' | 'sakura' | 'matcha'
}

export interface IStabilityParagraph {
    textKey: string
    textFallback: string
}

export interface IStabilityLink {
    labelKey: string
    labelFallback: string
    href: string
    icon: string
    dataCy: string
}

export interface IStabilitySection {
    id: string
    eyebrowKey: string
    eyebrowFallback: string
    titleKey: string
    titleFallback: string
    paragraphs: IStabilityParagraph[]
    link?: IStabilityLink
}
