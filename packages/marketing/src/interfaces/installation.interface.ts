import type { ENSO_SECTION_SURFACE } from '~/enums/enso-section.enum'
import type { IEnsoArt, IEnsoSharedArt } from '~/interfaces/enso.interface'
import type { TEnsoArtVars, TEnsoSectionAfter } from '~/types/enso.type'

/**
 * Interfaces for the /installation page.
 * Code snippets are universal data (identical in all languages) — they live
 * in consts, not i18n, to avoid vue-i18n brace-interpolation conflicts.
 */

/** Un extrait de code d'une étape ; plusieurs extraits = des onglets, un seul = le nom de fichier en en-tête. */
export interface IInstallationSnippet extends IInstallationCodeBlock {
    value: string
    /** Libellé d'onglet en donnée (npm, pnpm…) ; sinon `labelKey` / `labelFallback`. */
    label?: string
    labelKey?: string
    labelFallback?: string
    /** Phrase d'amorce affichée au-dessus du code quand cet onglet est actif. */
    subKey?: string
    subFallback?: string
    dataCy: string
}

/** Une bande de la page : fond, illustration du kit, texte et code. */
export interface IInstallationStep {
    id: string
    surface: `${ENSO_SECTION_SURFACE}`
    art: IEnsoArt | IEnsoSharedArt
    /** Largeur d'affichage de l'illustration, pour choisir le fichier du `srcset`. */
    artWidth: number
    /** Illustration large (branche, crête) : boîte moins haute. */
    artWide?: boolean
    /** Bourgeon : fondu vers le haut et la droite, comme la maquette. */
    artFaded?: boolean
    eyebrowKey?: string
    eyebrowFallback?: string
    titleKey: string
    titleFallback: string
    descriptionKey: string
    descriptionFallback: string
    noteKey?: string
    noteFallback?: string
    /** Nom accessible du groupe d'onglets, quand il y en a. */
    tabsLabelKey?: string
    tabsLabelFallback?: string
    snippets: IInstallationSnippet[]
}

export interface IInstallationCodeBlock {
    code: string
    lang: string
    filename?: string
}

export interface IInstallationPeerDep {
    pkg: string
    /** Seul `vue` est obligatoire. */
    mandatory: boolean
    required: string
    usedByKey: string
}


/** Une bande prête pour le template : sens, numéro de sceau, bande précédente et variables d'illustration. */
export interface IInstallationStepView extends IInstallationStep {
    after: TEnsoSectionAfter
    artVars: TEnsoArtVars
    flipped: boolean
    number: number
    hasTabs: boolean
}

export interface IInstallationPeerDepView extends IInstallationPeerDep {
    tagKey: string
    tagFallback: string
}
