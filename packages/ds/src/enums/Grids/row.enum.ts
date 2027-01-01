export enum FLEX_DIRECTION {
    /*********************************************************
     * ROW
     *
     * @description
     * Items are laid out left to right (default).
     ********************************************************/
    ROW = 'row',
    /*********************************************************
     * COLUMN
     *
     * @description
     * Items are stacked top to bottom.
     ********************************************************/
    COLUMN = 'column',
    /*********************************************************
     * COLUMN_REVERSE
     *
     * @description
     * Items are stacked bottom to top.
     ********************************************************/
    COLUMN_REVERSE = 'column-reverse',
    /*********************************************************
     * ROW_REVERSE
     *
     * @description
     * Items are laid out right to left.
     ********************************************************/
    ROW_REVERSE = 'row-reverse'
}

/*********************************************************
 * ROW_GUTTER
 *
 * @description
 * Echelons de gouttiere de la grille. La valeur d'un echelon est la
 * gouttiere TOTALE entre deux colonnes voisines : chaque `<origam-col>`
 * en pose la moitie en padding de chaque cote, et le `<origam-row>` en
 * retire la moitie en marge negative pour que le bord exterieur de la
 * grille affleure son conteneur.
 *
 * @description
 * Les valeurs vivent dans les feuilles de tokens
 * (`--origam-row--gutter-{echelon}---gap`), pas ici : cet enum ne nomme
 * que les echelons.
 ********************************************************/
export enum ROW_GUTTER {
    /*********************************************************
     * NONE
     *
     * @description
     * No gutter at all - columns touch, and the row adds no negative margin.
     ********************************************************/
    NONE = 'none',
    /*********************************************************
     * DENSE
     *
     * @description
     * A tight 8px gutter: 4px of padding per column side, -4px on the row.
     ********************************************************/
    DENSE = 'dense',
    /*********************************************************
     * DEFAULT
     *
     * @description
     * A 16px gutter: 8px of padding per column side, -8px on the row.
     ********************************************************/
    DEFAULT = 'default',
    /*********************************************************
     * COMFORTABLE
     *
     * @description
     * A roomy 24px gutter: 12px of padding per column side, -12px on the row. This is the default.
     ********************************************************/
    COMFORTABLE = 'comfortable'
}
