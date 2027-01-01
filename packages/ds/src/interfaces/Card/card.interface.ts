import type {
    IActiveEmits,
    IActiveProps
} from '../Commons/active.interface'
import type {
    IAdjacentEmits,
    IAdjacentProps
} from '../Commons/adjacent.interface'
import type { IBorderProps } from '../Commons/border.interface'
import type {
    IBgColorProps,
    IColorProps
} from '../Commons/color.interface'
import type {
    ICommonsComponentProps,
    ITagProps
} from '../Commons/commons.interface'
import type { IDensityProps } from '../Commons/density.interface'
import type { IDimensionProps } from '../Commons/dimension.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type { IHoverEmits, IHoverProps } from '../Commons/hover.interface'
import type { ILinkProps } from '../Commons/router.interface'
import type { ILoaderProps } from '../Commons/loader.interface'
import type { ILocationProps } from '../Commons/location.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IPositionProps } from '../Commons/position.interface'
import type { IRippleProps } from '../Commons/ripple.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'

import type { IContentProps } from '../Commons/content.interface'

import type { TCardType } from '../../types/Card/card.type'

// `IColorProps` exposes `color` / `bgColor` / hover / active colour
// hooks. Pre-fix `ICardProps` did NOT extend it, so a consumer
// `<origam-card color="primary">` was silently a no-op despite Card's
// SCSS reading `var(--origam-card---color)` / `--background`.
// Reported by the user in the audit pass that surfaced the Switch
// `color` regression.
//
// `IActiveProps` adds `active?: boolean | IStateEffectConfig` /
// `activeClass?: string` so `useStateFlag` can vmodel the pressed state
// and `useStateEffect` resolves the `active` object's `color` /
// `bgColor` overrides. `IHoverProps` types `hover` as `boolean | IStateEffectConfig`
// (#1100) — the runtime already read the object form.
export interface ICardProps extends ICommonsComponentProps, ITagProps, IBorderProps, IColorProps, IBgColorProps, IDensityProps, IDimensionProps, IElevationProps, ILoaderProps, ILocationProps, IPositionProps, IRoundedProps, IMarginProps, IPaddingProps, ILinkProps, IRippleProps, IAdjacentProps, IActiveProps, IHoverProps, IContentProps {
    disabled?: boolean
    /*********************************************************
     * flat
     *
     * @description
     * Removes the shadow and the hover effect. An explicit `elevation` still draws its
     * shadow.
     ********************************************************/
    flat?: boolean
    /*********************************************************
     * image
     *
     * @description
     * URL of the image shown in the media area of the card.
     ********************************************************/
    image?: string
    /*********************************************************
     * link
     *
     * @description
     * Makes the card interactive (ripple and overlay) even without `href`, `to` or a
     * click listener.
     ********************************************************/
    link?: boolean
    /*********************************************************
     * stretchedLink (#1735)
     *
     * @description
     * With `href`/`to`: the title becomes the card's single link and its
     * clickable area covers the whole card, while interactive children
     * (chips, buttons) stay clickable. The root is NOT an `<a>`.
     ********************************************************/
    stretchedLink?: boolean
    subtitle?: string | number
    text?: string | number
    title?: string | number
    type?: TCardType
    /*********************************************************
     * titleId
     *
     * @description
     * DOM id of the title element, so another element such as a dialog can point
     * `aria-labelledby` at it.
     *
     * @remarks
     * Forwarded to `OrigamCardHeader`; kept apart from `id`, already the
     * card's root and style id.
     ********************************************************/
    titleId?: string
}

/** Emits fired by `<OrigamCard>` — prepend/append clicks + active/hover
 *  state propagation. */
export interface ICardEmits extends IAdjacentEmits, IActiveEmits, IHoverEmits {}

/** Slot signatures for `<OrigamCard>`. The `header.*` slots forward into
 *  the nested `<OrigamCardHeader>`'s own named slots. */
export interface ICardSlots {
    /** Overrides the whole loader/header/asset/text/footer layout. */
    wrapper?: () => any
    /*********************************************************
     * loader
     *
     * @description
     * Replaces the loading indicator.
     ********************************************************/
    loader?: () => any
    /*********************************************************
     * header
     *
     * @description
     * Replaces the card header.
     ********************************************************/
    header?: () => any
    /*********************************************************
     * header.append
     *
     * @description
     * Content after the header text.
     ********************************************************/
    'header.append'?: () => any
    /*********************************************************
     * header.prepend
     *
     * @description
     * Content before the header text.
     ********************************************************/
    'header.prepend'?: () => any
    /*********************************************************
     * header.title
     *
     * @description
     * Title of the header.
     ********************************************************/
    'header.title'?: () => any
    /*********************************************************
     * header.subtitle
     *
     * @description
     * Subtitle of the header.
     ********************************************************/
    'header.subtitle'?: () => any
    /*********************************************************
     * header.content
     *
     * @description
     * Replaces the text block of the header.
     ********************************************************/
    'header.content'?: () => any
    /*********************************************************
     * asset
     *
     * @description
     * Replaces the media area.
     ********************************************************/
    asset?: () => any
    /*********************************************************
     * text
     *
     * @description
     * Replaces the text block.
     ********************************************************/
    text?: () => any
    /*********************************************************
     * default
     *
     * @description
     * Free content of the card body.
     ********************************************************/
    default?: () => any
    /*********************************************************
     * footer
     *
     * @description
     * Content at the bottom of the card.
     ********************************************************/
    footer?: () => any
}
