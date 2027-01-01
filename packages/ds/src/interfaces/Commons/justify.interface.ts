import type { TJustify } from '../../types/Commons/justify.type'

export interface IJustifyProps {
    justify?: TJustify,
    /*********************************************************
     * justifySm
     *
     * @description
     * Main-axis alignment from the `sm` breakpoint up.
     ********************************************************/
    justifySm?: TJustify,
    /*********************************************************
     * justifyMd
     *
     * @description
     * Main-axis alignment from the `md` breakpoint up.
     ********************************************************/
    justifyMd?: TJustify,
    /*********************************************************
     * justifyLg
     *
     * @description
     * Main-axis alignment from the `lg` breakpoint up.
     ********************************************************/
    justifyLg?: TJustify,
    /*********************************************************
     * justifyXl
     *
     * @description
     * Main-axis alignment from the `xl` breakpoint up.
     ********************************************************/
    justifyXl?: TJustify,
    /*********************************************************
     * justifyXxl
     *
     * @description
     * Main-axis alignment from the `xxl` breakpoint up.
     ********************************************************/
    justifyXxl?: TJustify
}
