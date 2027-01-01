export enum BRACKET_TYPE {
    /** Single-elimination — one loss eliminates a participant. */
    SINGLE_ELIMINATION = 'single-elimination',
    /** Double-elimination — two losses required to eliminate a participant. */
    DOUBLE_ELIMINATION = 'double-elimination',
    /** Round-robin — every participant plays against every other participant. */
    ROUND_ROBIN = 'round-robin'
}
