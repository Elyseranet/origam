import type { IBorderProps } from '../Commons/border.interface'
import type { IBgColorProps, IColorProps } from '../Commons/color.interface'
import type { ICommonsComponentProps } from '../Commons/commons.interface'
import type { IDimensionProps } from '../Commons/dimension.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'

import type { TBlock } from '../../types/Commons/anchor.type'

/*********************************************************
 * IFigureProps
 *
 * @description
 * `caption` — caption text, overridden by the `caption` slot.
 * `credit` — attribution, rendered as a `<small>` inside the `<figcaption>`, overridden by the `credit` slot.
 * `captionPosition` — first (`'top'`) or last (`'bottom'`, default) child of the `<figure>`.
 *
 * @description
 * Everything else comes from the Commons interfaces; nothing is redeclared.
 ********************************************************/
export interface IFigureProps extends ICommonsComponentProps, IDimensionProps, IMarginProps, IPaddingProps, IRoundedProps, IBorderProps, IElevationProps, IColorProps, IBgColorProps {
    caption?: string
    credit?: string
    captionPosition?: TBlock
}

export interface IFigureEmits {}

/*********************************************************
 * IFigureSlots
 *
 * @description
 * `default` is the media (any element or component).
 ********************************************************/
export interface IFigureSlots {
    default?: () => any
    caption?: () => any
    credit?: () => any
}
