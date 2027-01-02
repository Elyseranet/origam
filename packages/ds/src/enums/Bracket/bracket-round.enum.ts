/*********************************************************
 * BRACKET_ROUND_SIDE
 *
 * @description
 * Which tree of a double-elimination bracket a round belongs to: winner, loser
 * or grand final. Leave `IBracketRound.side` `undefined` for single
 * elimination.
 ********************************************************/
export enum BRACKET_ROUND_SIDE {
    /** Round of the winners tree. */
    WINNER = 'winner',
    /** Round of the losers tree. */
    LOSER = 'loser',
    /** Grand final round. */
    GRAND_FINAL = 'grand-final'
}
