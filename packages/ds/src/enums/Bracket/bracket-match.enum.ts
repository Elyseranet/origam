export enum BRACKET_MATCH_STATUS {
    /*********************************************************
     * PENDING
     *
     * @description
     * Match has not started yet.
     ********************************************************/
    PENDING = 'pending',
    /*********************************************************
     * LIVE
     *
     * @description
     * Match is currently in progress.
     ********************************************************/
    LIVE = 'live',
    /*********************************************************
     * COMPLETED
     *
     * @description
     * Match has finished with a determined result.
     ********************************************************/
    COMPLETED = 'completed',
    /*********************************************************
     * FORFEITED
     *
     * @description
     * Match was forfeited — one or both participants did not compete.
     ********************************************************/
    FORFEITED = 'forfeited'
}
