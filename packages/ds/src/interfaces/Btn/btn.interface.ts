import type { IActiveProps } from '../Commons/active.interface'
import type {
    IAdjacentProps,
    IAdjacentSlots
} from '../Commons/adjacent.interface'
import type { IBackdropProps } from '../Commons/backdrop.interface'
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
import type {
    IGroupEmits,
    IGroupItemProps
} from '../Commons/group.interface'
import type {
    IHoverEmits,
    IHoverProps
} from '../Commons/hover.interface'
import type { ILinkProps } from '../Commons/router.interface'
import type { IControlLoaderProps } from '../Commons/loader.interface'
import type { ILocationProps } from '../Commons/location.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IOpacityProps } from '../Commons/opacity.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IPositionProps } from '../Commons/position.interface'
import type { IRippleProps } from '../Commons/ripple.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'
import type { ISizeProps } from '../Commons/size.interface'
import type { ITypographyProps } from '../Commons/typography.interface'
import type { IActionVariantProps } from '../Commons/variant.interface'

import type { TIcon } from '../../types/Icon/icon.type'
import type {
    TStatus,
    TStatusPosition
} from '../../types/Commons/status.type'

/** Btn needs `status` / `statusIconPosition` from IStatusProps but its own
 *  `icon` prop accepts `boolean | TIcon` (boolean = icon-only mode) which is
 *  wider than `IIconProps.icon?: TIcon`.  Pulling the two status props in
 *  directly avoids the TS2430 incompatible-extends error. */
export interface IBtnProps extends ICommonsComponentProps, IColorProps, IBgColorProps, IBackdropProps, IOpacityProps, IBorderProps, IDensityProps, IDimensionProps, IElevationProps, IRoundedProps, ITagProps, ISizeProps, ILinkProps, IRippleProps, IControlLoaderProps, IPositionProps, ILocationProps, IGroupItemProps, IPaddingProps, IMarginProps, IAdjacentProps, IHoverProps, IActiveProps, IActionVariantProps, Pick<ITypographyProps, 'fontSize' | 'fontWeight' | 'lineHeight' | 'letterSpacing'> {
    /** Pass `true` to activate icon-only mode; pass a `TIcon` value to set the icon. */
    icon?: boolean | TIcon
    /*********************************************************
     * Overlay
     *
     * @description
     * `false` turns off the state veil (`__overlay`) shown on hover / focus-visible / active. Default `true`.
     ********************************************************/
    overlay?: boolean
    block?: boolean
    slim?: boolean
    stacked?: boolean
    /*********************************************************
     * wrap
     *
     * @description
     * Lets the label wrap onto several lines and the button grow with it.
     ********************************************************/
    wrap?: boolean
    text?: string
    /*********************************************************
     * status
     *
     * @description
     * Status shown by the button: sets its color and its status icon.
     ********************************************************/
    status?: TStatus
    /*********************************************************
     * statusIconPosition
     *
     * @description
     * Where the status icon is placed.
     ********************************************************/
    statusIconPosition?: TStatusPosition
}

/**
 * Emit signatures for `<OrigamBtn>`.
 *
 * ⛔ REMOVED SURFACE (#443, #577) — `click:prepend` / `click:append` used to
 * be inherited from `IAdjacentEmits`. They are GONE, not merely typed
 * away: `<OrigamBtn>` no longer relays a click from the prepend/append zone
 * at all (see `OrigamBtn.vue`, the spans carry no `@click` any more).
 *
 * They were never reachable by keyboard: the emit was bound to the
 * `origam-btn__prepend` / `origam-btn__append` `<span>`, while a keyboard
 * activation synthesises its click on the component ROOT, which never
 * reaches a descendant listener. The fix `useAdjacent` applies on the other
 * ten consumers — promote the zone to a `role="button"` tab stop — is
 * ILLEGAL here: Btn renders as `<button>` or `<a>`, and both forbid an
 * interactive-content descendant and any descendant with `tabindex`.
 *
 * Two actions are two buttons: compose them with `<origam-btn-group>`. The
 * `prepend` / `append` SLOTS are unaffected — see {@link IBtnSlots}.
 *
 * ⛔ #1152 — `update:hover` used to leave UNDECLARED: `useStateFlag(props,
 * {state: 'hover'})` writes through the `hover` v-model from `set()` /
 * `unset()`, wired on `@mouseenter` / `@mouseleave`. Vue warned on EVERY
 * hover of every button ("neither declared in the emits option"), and the
 * `onUpdate:hover` handler stayed in `$attrs`. Pinned by
 * `packages/tests/TU/origam/relay-emits-declaration.spec.ts`.
 */
export interface IBtnEmits extends IGroupEmits, IHoverEmits {}

/** Slot signatures for `<OrigamBtn>`. */
export interface IBtnSlots extends IAdjacentSlots {
    /** Overrides the whole loader/prepend/content/append layout. */
    wrapper?: () => any
    /** Overrides the active loader (line/circular), receives the
     *  forwarded `<OrigamProgress>` props. */
    loader?: (data: Record<string, unknown>) => any
    /*********************************************************
     * default
     *
     * @description
     * Label of the button.
     ********************************************************/
    default?: () => any
}
