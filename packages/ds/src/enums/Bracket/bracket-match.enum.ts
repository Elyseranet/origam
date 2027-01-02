export enum BRACKET_MATCH_STATUS {
    /** Match has not started yet. */
    PENDING = 'pending',
    /** Match is currently in progress. */
    LIVE = 'live',
    /** Match has finished with a determined result. */
    COMPLETED = 'completed',
    /** Match was forfeited — one or both participants did not compete. */
    FORFEITED = 'forfeited'
}
