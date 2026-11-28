/** Fond d'une bande de page : les trois niveaux de surface du design system. */
export enum ENSO_SECTION_SURFACE {
    DEFAULT = 'default',
    OVERLAY = 'overlay',
    SUNKEN = 'sunken'
}

/** Ce que la bande qui entre peint à sa jonction avec la précédente. */
export enum ENSO_SECTION_JUNCTION {
    /** Même fond (ou aucune bande avant) : rien, l'espace suffit. */
    NONE = 'none',
    /** Vers `overlay` : lavis montant (T1 de la home). */
    WASH = 'wash',
    /** Retour vers `default` : bord de pinceau sec `dry-02` qui mord vers le haut (T2). */
    EDGE = 'edge',
    /** Vers `sunken` : double lavis au pinceau (T3). */
    DOUBLE = 'double',
    /** Sous l'en-tête de page : lavis court, qui ne remonte jamais jusqu'au texte. */
    HEADER = 'header'
}
