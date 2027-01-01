import type { TTooltipOverlayProps } from '../../types/Tooltip/tooltip.type'
import type { IActivatorProps } from '../Commons/activator.interface'
import type {
    IBgColorProps,
    IColorProps
} from '../Commons/color.interface'
import type {
    ICommonsComponentEmits,
    ICommonsComponentProps
} from '../Commons/commons.interface'
import type { IDimensionProps } from '../Commons/dimension.interface'
import type { ILazyProps } from '../Commons/lazy.interface'
import type { ILocationStrategyProps } from '../Commons/location.interface'
import type { IScrimProps } from '../Overlay/overlay-scrim.interface'
import type { IScrollStrategyProps } from '../Commons/scroll.interface'
import type { ITransitionComponentProps } from '../Commons/transition-component.interface'
import type { ITypographyProps } from '../Commons/typography.interface'

export interface ITooltipProps extends ICommonsComponentProps, TTooltipOverlayProps, IColorProps, IBgColorProps, IDimensionProps, IActivatorProps, ILocationStrategyProps, IScrollStrategyProps, ILazyProps, ITransitionComponentProps, IScrimProps, Pick<ITypographyProps, 'fontSize' | 'fontWeight' | 'lineHeight'> {
    id?: string
    text?: string
}

/** Emits fired by `<OrigamTooltip>` — v-model on the open state. */
export interface ITooltipEmits extends ICommonsComponentEmits {}

/** Slot signatures for `<OrigamTooltip>`. */
export interface ITooltipSlots {
    /*********************************************************
     * activator
     *
     * @description
     * Element that opens the tooltip; bind the received `props` on it.
     *
     * @remarks
     * Unlike the Menu activator, no `isActive` flag is forwarded.
     ********************************************************/
    activator?: (data: { props: Record<string, unknown> }) => any
    /** Tooltip body. Falls back to the `text` prop when omitted. */
    default?: () => any
}
