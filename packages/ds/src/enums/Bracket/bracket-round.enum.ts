/*********************************************************
 * BRACKET_ROUND_SIDE
 *
 * @description
 * Which tree of a double-elimination bracket a round belongs to: winner, loser
 * or grand final. Leave `IBracketRound.side` `undefined` for single
 * elimination.
 ********************************************************/
export enum BRACKET_ROUND_SIDE {
    /*********************************************************
     * WINNER
     *
     * @description
     * Round of the winners tree.
     ********************************************************/
    WINNER = 'winner',
    /*********************************************************
     * LOSER
     *
     * @description
     * Round of the losers tree.
     ********************************************************/
    LOSER = 'loser',
    /*********************************************************
     * GRAND_FINAL
     *
     * @description
     * Grand final round.
     ********************************************************/
    GRAND_FINAL = 'grand-final'
}
