import type { TJustify } from '../../types/Commons/justify.type'

export interface IJustifyProps {
    justify?: TJustify,
    /** Main-axis alignment from the `sm` breakpoint up. */
    justifySm?: TJustify,
    /** Main-axis alignment from the `md` breakpoint up. */
    justifyMd?: TJustify,
    /** Main-axis alignment from the `lg` breakpoint up. */
    justifyLg?: TJustify,
    /** Main-axis alignment from the `xl` breakpoint up. */
    justifyXl?: TJustify,
    /** Main-axis alignment from the `xxl` breakpoint up. */
    justifyXxl?: TJustify
}
