import type { IIconProps } from '../Icon/icon.interface'

import {
    TStatus,
    TStatusPosition
} from '../../types/Commons/status.type'

export interface IStatusProps extends IIconProps {
    /*********************************************************
     * status
     *
     * @description
     * Semantic status: `success`, `info`, `warning` or `error`. It sets the colour and
     * the icon.
     ********************************************************/
    status?: TStatus
    /*********************************************************
     * statusIconPosition
     *
     * @description
     * Where the status icon goes: `prepend` (default), `append`, `replace` or `both`.
     ********************************************************/
    statusIconPosition?: TStatusPosition
}
