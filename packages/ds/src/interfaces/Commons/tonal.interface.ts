/*********************************************************
 * ITonalProps
 *
 * @description
 * #1744 — tonal form of an intent: pale surface (`bgSubtle`), matching text
 * (`fgSubtle`) and matching border colour (`border`, `fgSubtle` for the
 * action intents that declare none). The intent is the first one found among
 * `bgColor`, `color` and `status`.
 *
 * @description
 * Not a `variant` preset (ADR-005 D7): a preset table is a STATIC bag of props
 * and the tonal surface depends on a DYNAMIC intent, so it cannot be written as
 * `var()` strings. Consumed once, in `useStateEffect`.
 *
 * @description
 * Intents with no `bgSubtle` rung (`secondary`, `neutral`, `ghost`) keep their
 * normal surface.
 ********************************************************/
export interface ITonalProps {
    tonal?: boolean
}

/*********************************************************
 * ITonalTokens
 *
 * @description
 * The three `var()` expressions of the tonal form of one intent.
 ********************************************************/
export interface ITonalTokens {
    bg: string
    fg: string
    border: string
}
