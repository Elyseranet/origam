import type { TIcon } from '../../types/Icon/icon.type'

export interface IControlProps {
    icon: TIcon
    class: string
    /*********************************************************
     * aria-label
     *
     * @description
     * Accessible name of the control.
     ********************************************************/
    'aria-label': string
}
