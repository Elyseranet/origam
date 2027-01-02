import type { IOverlayProps } from '../../interfaces/Commons/overlay.interface'
import type { IActiveProps } from '../../interfaces/Commons/active.interface'
import type { IHoverProps } from '../../interfaces/Commons/hover.interface'
import OrigamSnackbar from '../../components/Snackbar/OrigamSnackbar.vue'

/*********************************************************
 * TOrigamSnackbar
 *
 * @description
 * Instance type of `<OrigamSnackbar>`, for typing a template ref.
 ********************************************************/
export type TOrigamSnackbar = InstanceType<typeof OrigamSnackbar>

/*********************************************************
 * TSnackbarOverlayProps
 *
 * @description
 * Overlay props accepted by the snackbar.
 ********************************************************/
export type TSnackbarOverlayProps = Omit<IOverlayProps, 'disableGlobalStack' | 'noClickAnimation' | 'persistent' | 'scrim' | 'scrollStrategy'>

/*********************************************************
 * TSnackbarActiveProps
 *
 * @description
 * Active-state props accepted by the snackbar.
 ********************************************************/
export type TSnackbarActiveProps = Omit<IActiveProps, 'activeClass'>

/*********************************************************
 * TSnackbarHoverProps
 *
 * @description
 * Hover-state props accepted by the snackbar.
 ********************************************************/
export type TSnackbarHoverProps = Omit<IHoverProps, 'hover' | 'hoverClass'>
