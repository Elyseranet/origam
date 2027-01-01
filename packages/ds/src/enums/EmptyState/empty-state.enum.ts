/**
 * Closed enum of valid `preset` values for `<OrigamEmptyState>`.
 *
 * Mirrors `TEmptyStatePreset` but exposes a runtime value usable in
 * iteration (`Object.values(EMPTY_STATE_PRESET)`), in stories, and in
 * defensive `switch` blocks. Members are kebab-cased to match the
 * string literal type — the goal is interchangeability with the type,
 * not stylistic uniformity with the rest of the enums folder.
 */
export enum EMPTY_STATE_PRESET {
    /*********************************************************
     * NO_DATA
     *
     * @description
     * No items exist yet — prompts the user to create the first one.
     ********************************************************/
    NO_DATA = 'no-data',
    /*********************************************************
     * NO_RESULTS
     *
     * @description
     * A search or filter returned zero matches.
     ********************************************************/
    NO_RESULTS = 'no-results',
    /*********************************************************
     * ERROR
     *
     * @description
     * Data loading failed — shows an error state with a retry affordance.
     ********************************************************/
    ERROR = 'error',
    /*********************************************************
     * OFFLINE
     *
     * @description
     * No network connection — asks the user to check their connection.
     ********************************************************/
    OFFLINE = 'offline',
    /*********************************************************
     * LOCKED
     *
     * @description
     * Content is gated behind a plan or permission.
     ********************************************************/
    LOCKED = 'locked'
}
