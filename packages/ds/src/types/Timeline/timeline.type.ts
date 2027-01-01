import type OrigamTimeline from '../../components/Timeline/OrigamTimeline.vue'
import type OrigamTimelineItem from '../../components/Timeline/OrigamTimelineItem.vue'
import { TIMELINE_SIDE } from '../../enums/Timeline/timeline.enum'
import type { TDirection } from '../Commons/direction.type'

/*********************************************************
 * TOrigamTimeline
 *
 * @description
 * Instance type of `<OrigamTimeline>`, for typing a template ref.
 ********************************************************/
export type TOrigamTimeline = InstanceType<typeof OrigamTimeline>
/*********************************************************
 * TOrigamTimelineItem
 *
 * @description
 * Instance type of `<OrigamTimelineItem>`, for typing a template ref.
 ********************************************************/
export type TOrigamTimelineItem = InstanceType<typeof OrigamTimelineItem>
/*********************************************************
 * TTimelineSide
 *
 * @description
 * Side of the track for timeline content: start, end or alternating.
 ********************************************************/
export type TTimelineSide = `${TIMELINE_SIDE}`

/**
 * Layout axis of `<OrigamTimeline>`. Mirrors the global `TDirection` so
 * the timeline plays nicely with the rest of the design system's
 * direction props.
 */
export type TTimelineOrientation = TDirection
