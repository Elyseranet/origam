import type { TIcon } from '../../types/Icon/icon.type'

export interface IControlProps {
    icon: TIcon
    class: string
    /** Accessible name of the control. */
    'aria-label': string
}
