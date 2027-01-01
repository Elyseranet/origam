import type { TSize } from '../../types/Commons/size.type'

export interface ISizeProps {
    /**
     * Size of the component: `x-small`, `small`, `default`, `large`, `x-large`, or a
     * number of pixels.
     */
    size?: TSize | number
}
