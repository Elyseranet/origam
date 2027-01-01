import OrigamMediaScrubber from '../../components/Media/OrigamMediaScrubber.vue'
import type { TDirection } from '../Commons/direction.type'

/*********************************************************
 * TOrigamMediaScrubber
 *
 * @description
 * Instance type of `<OrigamMediaScrubber>`, for typing a template ref.
 ********************************************************/
export type TOrigamMediaScrubber = InstanceType<typeof OrigamMediaScrubber>

/**
 * Layout axis for `<OrigamMediaScrubber>`. Horizontal is the default,
 * matches the YouTube timeline shape; vertical is the volume / level
 * meter shape (top = max, bottom = min).
 *
 * Mirrors the global `TDirection` so the scrubber plays nicely with the
 * rest of the design system's direction props.
 */
export type TMediaScrubberOrientation = TDirection
