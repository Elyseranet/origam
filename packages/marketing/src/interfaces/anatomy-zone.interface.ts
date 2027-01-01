export interface IAnatomyZone {
    /** Classe BEM de la zone, telle qu'affichée dans la légende (`.origam-field__prefix`). */
    cls: string
    /** Slots qui écrivent dans cette zone ; ils quittent les autres items de légende. */
    slots: string[]
    /** Rectangle à dessiner ; absent quand le schéma le dessine déjà. */
    box?: { x: number, y: number, w: number, h: number }
    /** Requis pour une zone qui n'est pas déjà dans la légende. */
    description?: string
}

export interface IAnatomySpec {
    slug: string
    zones: IAnatomyZone[]
    /** Remplace le dessin de départ (quand il faut faire de la place). */
    svg?: string
    viewBox?: string
    code?: string
    /** Réécrits quand ils énumèrent les parties : le recalage automatique ne couvre que leur nombre. */
    svgDesc?: string
    figcaption?: string
}

export interface IAnatomyMarker {
    num: number
    x: number
    y: number
    r: number
}
