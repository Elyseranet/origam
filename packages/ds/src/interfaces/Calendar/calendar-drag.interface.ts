/*********************************************************
 * Internal
 *
 * @description
 * ⛔ Not exported by `interfaces/index.ts`: only `OrigamCalendar.vue` uses
 * these shapes.
 ********************************************************/

/** In-progress month-view drag-select range (day granularity). */
export interface IDragMonthState {
    /** Day where the drag started. */
    startDate: Date
    /** Day currently under the pointer. */
    endDate: Date
}

/** In-progress week/day-view drag-select range (minute granularity within a day). */
export interface IDragSlotState {
    /** Day on which the range is selected. */
    day: Date
    /** Start of the range, in minutes from midnight. */
    startMin: number
    /** End of the range, in minutes from midnight. */
    endMin: number
}
