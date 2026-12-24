import type { IOverlayProps } from '../../interfaces/Overlay/overlay.interface'
import type { IActiveProps } from '../../interfaces/Commons/active.interface'
import type { IHoverProps } from '../../interfaces/Commons/hover.interface'
import OrigamSnackbar from '../../components/Snackbar/OrigamSnackbar.vue'

export type TOrigamSnackbar = InstanceType<typeof OrigamSnackbar>

/*********************************************************
 * Omitted props (#752)
 *
 * @description
 * The snackbar hard-codes these; the state props of a surface that is not a control never had any effect.
 ********************************************************/
export type TSnackbarOverlayProps = Omit<IOverlayProps, 'disableGlobalStack' | 'noClickAnimation' | 'persistent' | 'scrim' | 'scrollStrategy'>

export type TSnackbarActiveProps = Omit<IActiveProps, 'activeClass'>

export type TSnackbarHoverProps = Omit<IHoverProps, 'hover' | 'hoverClass'>
