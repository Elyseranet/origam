/**
 * Which side of the track `<OrigamTimelineItem>` content renders on.
 * `ALTERNATING` flips left/right per item index (even → start, odd →
 * end) — see `contentSide` in `OrigamTimelineItem.vue`.
 */
export enum TIMELINE_SIDE {
    /** Content on the start side of the track. */
    START = 'start',
    /** Content on the end side of the track. */
    END = 'end',
    /** Alternates by item index: even at the start, odd at the end. */
    ALTERNATING = 'alternating'
}
