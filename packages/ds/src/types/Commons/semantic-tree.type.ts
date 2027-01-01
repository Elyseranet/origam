/*********************************************************
 * TSemanticLeaf
 *
 * @description
 * Value of a semantic theme token: any CSS value, as a string or a number.
 *
 * @remarks
 * A leaf path resolves to its `--origam-*` variable through
 * `tokenPathToCssVar`. Keep it plain JSON so a theme export
 * round-trips without loss.
 ********************************************************/
export type TSemanticLeaf =
    /*********************************************************
     * string
     *
     * @description
     * A text value of a theme token.
     ********************************************************/
    string |
    /*********************************************************
     * number
     *
     * @description
     * A numeric value of a theme token.
     ********************************************************/
    number
