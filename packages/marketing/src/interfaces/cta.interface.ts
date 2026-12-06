import type { IEnsoArt } from '~/interfaces/enso.interface'
import type { TCtaSurface } from '~/types/cta.type'
import type { TEnsoArtVars } from '~/types/enso.type'

export interface ICtaPlane {
    key: string
    art: IEnsoArt
    /** Largeur d'affichage approximative (px CSS), qui choisit le fichier 1x / 2x. */
    displayWidth: number
    /** Vitesse de la couche `OrigamParallaxLayer` (négative : le plan descend quand la section entre). */
    speed: number
    /** Le plan cache le soleil : une silhouette opaque de sa crête est posée derrière lui (#1623). */
    silhouette?: boolean
}

export interface ICtaPlaneView {
    key: string
    speed: number
    classes: string[]
    style: TEnsoArtVars
    silhouette: boolean
}

/** Le ciel part de la surface de la dernière section de la page. */
export interface ICtaProps {
    surface: TCtaSurface
    /** Dosage D1 : cinq pétales dans la scène (pages éditoriales). Absents sinon, et sous `prefers-reduced-motion`. */
    petals?: boolean
}
