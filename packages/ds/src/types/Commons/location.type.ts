import { Ref } from 'vue'
import { LOCATION_STRATEGIES } from '../../enums/Commons/location.enum'

import type { TParsedAnchor } from './anchor.type'
import type { ILocationStrategyData, ILocationStrategyProps } from '../../interfaces/Commons/location.interface'

/*********************************************************
 * TLocationStrategyFn
 *
 * @description
 * Custom positioning strategy of an overlay: it may return an `updateLocation`
 * function.
 ********************************************************/
export type TLocationStrategyFn = (
    data: ILocationStrategyData,
    props: ILocationStrategyProps,
    contentStyles: Ref<Record<string, string>>
) => undefined | { updateLocation: (e: Event) => void }

/*********************************************************
 * TLocationStrategy
 *
 * @description
 * Built-in positioning of an overlay: `static` or `connected` to its
 * activator.
 ********************************************************/
export type TLocationStrategy = `${LOCATION_STRATEGIES}`

/*********************************************************
 * TPlacement
 *
 * @description
 * Anchor point of the activator and origin point of the content.
 ********************************************************/
export type TPlacement = { anchor: TParsedAnchor, origin: TParsedAnchor }

/*********************************************************
 * TAxisOverflow
 *
 * @description
 * Overflow on one axis, before and after the available space.
 ********************************************************/
export type TAxisOverflow = { before: number, after: number }

/*********************************************************
 * TOverflow
 *
 * @description
 * Overflow of the content on both axes.
 ********************************************************/
export type TOverflow = { x: TAxisOverflow, y: TAxisOverflow }
