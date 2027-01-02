import type { TAlign } from '../../types/Commons/align.type'

export interface IAlignProps {
    /** Cross-axis alignment: `start`, `end`, `center`, `baseline` or `stretch`. */
    align?: TAlign,
    /** Alignment from the `sm` breakpoint up. */
    alignSm?: TAlign,
    /** Alignment from the `md` breakpoint up. */
    alignMd?: TAlign,
    /** Alignment from the `lg` breakpoint up. */
    alignLg?: TAlign,
    /** Alignment from the `xl` breakpoint up. */
    alignXl?: TAlign,
    /** Alignment from the `xxl` breakpoint up. */
    alignXxl?: TAlign
}
