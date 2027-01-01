export enum BRACKET_TYPE {
    /*********************************************************
     * SINGLE_ELIMINATION
     *
     * @description
     * Single-elimination — one loss eliminates a participant.
     ********************************************************/
    SINGLE_ELIMINATION = 'single-elimination',
    /*********************************************************
     * DOUBLE_ELIMINATION
     *
     * @description
     * Double-elimination — two losses required to eliminate a participant.
     ********************************************************/
    DOUBLE_ELIMINATION = 'double-elimination',
    /*********************************************************
     * ROUND_ROBIN
     *
     * @description
     * Round-robin — every participant plays against every other participant.
     ********************************************************/
    ROUND_ROBIN = 'round-robin'
}
