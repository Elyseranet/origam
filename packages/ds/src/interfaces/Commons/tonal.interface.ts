/*********************************************************
 * ITonalProps
 *
 * @description
 * Tonal look of an intent: pale background, matching text and border. The intent comes
 * from `bgColor`, `color` or `status`.
 ********************************************************/
export interface ITonalProps {
    /*********************************************************
     * tonal
     *
     * @description
     * Draws the tonal form of the intent. `secondary`, `neutral` and `ghost` have no
     * pale surface and look as usual.
     ********************************************************/
    tonal?: boolean
}

/*********************************************************
 * ITonalTokens
 *
 * @description
 * The three `var()` expressions of the tonal form of one intent.
 ********************************************************/
export interface ITonalTokens {
    /*********************************************************
     * bg
     *
     * @description
     * Background `var()` expression.
     ********************************************************/
    bg: string
    /*********************************************************
     * fg
     *
     * @description
     * Text `var()` expression.
     ********************************************************/
    fg: string
    /*********************************************************
     * border
     *
     * @description
     * Border colour `var()` expression.
     ********************************************************/
    border: string
}
