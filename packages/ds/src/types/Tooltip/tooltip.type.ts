import type { IOverlayProps } from '../../interfaces/Overlay/overlay.interface'
import OrigamTooltip from '../../components/Tooltip/OrigamTooltip.vue'

export type TOrigamTooltip = InstanceType<typeof OrigamTooltip>

/*********************************************************
 * Omitted props (#752)
 *
 * @description
 * The tooltip hard-codes these.
 ********************************************************/
export type TTooltipOverlayProps = Omit<IOverlayProps, 'absolute' | 'disableGlobalStack' | 'persistent'>
