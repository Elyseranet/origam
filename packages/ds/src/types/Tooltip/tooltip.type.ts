import type { IOverlayProps } from '../../interfaces/Overlay/overlay.interface'
import OrigamTooltip from '../../components/Tooltip/OrigamTooltip.vue'

/*********************************************************
 * TOrigamTooltip
 *
 * @description
 * Instance type of `<OrigamTooltip>`, for typing a template ref.
 ********************************************************/
export type TOrigamTooltip = InstanceType<typeof OrigamTooltip>

/*********************************************************
 * TTooltipOverlayProps
 *
 * @description
 * Overlay props accepted by the tooltip.
 ********************************************************/
export type TTooltipOverlayProps = Omit<IOverlayProps, 'absolute' | 'disableGlobalStack' | 'persistent'>
