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
 *
 * @description
 * Props of `<OrigamSection>`, a page section with an optional heading, media
 * column and layout.
 ********************************************************/
export interface ISectionProps extends ICommonsComponentProps, ITagProps, IDimensionProps, IMarginProps, IPaddingProps, IColorProps, IBgColorProps {
    /*********************************************************
     * layout
     *
     * @description
     * Layout of the section: `hero` (tall, centred), `split` (content and
     * `#media` side by side from 48rem of section width), `centered` (narrow,
     * centred) or `full-bleed` (no max width, no inline padding).
     *
     * @remarks
     * Not named `variant`, which is reserved for props presets. `split`
     * puts the columns side by side from 48rem of section width.
     ********************************************************/
    layout?: TSectionLayout
    /*********************************************************
     * title
     *
     * @description
     * Heading of the section. It names the section (`aria-labelledby`).
     ********************************************************/
    title?: string
    /*********************************************************
     * titleTag
     *
     * @description
     * HTML element of the heading. Defaults to `h2`.
     ********************************************************/
    titleTag?: TSectionTitleTag
}

/*********************************************************
 * ISectionSlots
 *
 * @description
 * Slots of `<OrigamSection>`.
 ********************************************************/
export interface ISectionSlots {
    /*********************************************************
     * title
     *
     * @description
     * Replaces the heading text.
     ********************************************************/
    title?: () => any
    /*********************************************************
     * default
     *
     * @description
     * Content under the heading.
     ********************************************************/
    default?: () => any
    /*********************************************************
     * media
     *
     * @description
     * Media column, rendered only when provided.
     ********************************************************/
    media?: () => any
}

/*********************************************************
 * ISectionEmits
 *
 * @description
 * Events of `<OrigamSection>`.
 ********************************************************/
export interface ISectionEmits {}
