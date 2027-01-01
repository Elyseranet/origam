import type { IColorProps } from '../Commons/color.interface'
import type { ICommonsComponentProps } from '../Commons/commons.interface'
import type { IDensityProps } from '../Commons/density.interface'
import type { ISizeProps } from '../Commons/size.interface'
import type { TIcon } from '../../types/Icon/icon.type'
import type { TIntent } from '../../types/Commons/intent.type'
import type {
    TTimelineOrientation,
    TTimelineSide
} from '../../types/Timeline/timeline.type'

/*********************************************************
 * ITimelineItemProps / ITimelineItemSlots
 *
 * @description
 * Props/slots for `<OrigamTimelineItem>` — the only consumer. Split
 * out of `interfaces/Timeline/timeline.interface.ts` under issue
 * #364, which used to hold two distinct component surfaces
 * (Timeline / TimelineItem) in one file.
 ********************************************************/
export interface ITimelineItemProps extends ICommonsComponentProps, IColorProps, IDensityProps, ISizeProps {
    title?: string
    subtitle?: string
    /*********************************************************
     * description
     *
     * @description
     * Body text under the title, replaced by the `#body` slot when provided.
     *
     * @remarks
     * With neither, the body element is not rendered.
     ********************************************************/
    description?: string
    icon?: TIcon
    intent?: TIntent
    isLast?: boolean
    truncateLine?: boolean
    side?: TTimelineSide
    /**
     * Layout direction forwarded by the parent OrigamTimeline. When unset
     * the item assumes vertical layout. Items rarely set this directly —
     * they receive it via inject from the parent.
     */
    orientation?: TTimelineOrientation
    index?: number
}

/** Slot signatures for `<OrigamTimelineItem>`. */
export interface ITimelineItemSlots {
    /*********************************************************
     * dot
     *
     * @description
     * Replaces the content of the dot.
     ********************************************************/
    dot?: () => any
    /** Overrides the whole title/subtitle header + body block. */
    default?: () => any
    /*********************************************************
     * body
     *
     * @description
     * Replaces the `description` text.
     ********************************************************/
    body?: () => any
}

/*********************************************************
 * ITimelineItemEmits
 *
 * @description
 * `<OrigamTimelineItem>` is a static render (dot + connector + title /
 * subtitle / body) — nothing is emitted.
 ********************************************************/
export interface ITimelineItemEmits {}
