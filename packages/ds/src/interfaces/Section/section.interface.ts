import type {
    IBgColorProps,
    IColorProps
} from '../Commons/color.interface'
import type {
    ICommonsComponentProps,
    ITagProps
} from '../Commons/commons.interface'
import type { IDimensionProps } from '../Commons/dimension.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'

import type {
    TSectionLayout,
    TSectionTitleTag
} from '../../types/Section/section.type'

/*********************************************************
 * ISectionProps
 ********************************************************/
export interface ISectionProps extends ICommonsComponentProps, ITagProps, IDimensionProps, IMarginProps, IPaddingProps, IColorProps, IBgColorProps {
    /*********************************************************
     * layout
     *
     * @description
     * Structural schema: `hero` (tall, centred), `split` (content and
     * `#media` side by side from 48rem of section width), `centered`
     * (narrow, centred), `full-bleed` (no max-width, no inline padding).
     * Not named `variant`, which ADR-005 keeps for props presets.
     ********************************************************/
    layout?: TSectionLayout
    /*********************************************************
     * title
     *
     * @description
     * Heading of the section. It names the section (`aria-labelledby`).
     ********************************************************/
    title?: string
    titleTag?: TSectionTitleTag
}

export interface ISectionSlots {
    title?: () => any
    default?: () => any
    media?: () => any
}

export interface ISectionEmits {}
