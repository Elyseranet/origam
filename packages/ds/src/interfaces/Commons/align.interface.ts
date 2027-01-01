import type { TAlign } from '../../types/Commons/align.type'

export interface IAlignProps {
    /*********************************************************
     * align
     *
     * @description
     * Cross-axis alignment: `start`, `end`, `center`, `baseline` or `stretch`.
     ********************************************************/
    align?: TAlign,
    /*********************************************************
     * alignSm
     *
     * @description
     * Alignment from the `sm` breakpoint up.
     ********************************************************/
    alignSm?: TAlign,
    /*********************************************************
     * alignMd
     *
     * @description
     * Alignment from the `md` breakpoint up.
     ********************************************************/
    alignMd?: TAlign,
    /*********************************************************
     * alignLg
     *
     * @description
     * Alignment from the `lg` breakpoint up.
     ********************************************************/
    alignLg?: TAlign,
    /*********************************************************
     * alignXl
     *
     * @description
     * Alignment from the `xl` breakpoint up.
     ********************************************************/
    alignXl?: TAlign,
    /*********************************************************
     * alignXxl
     *
     * @description
     * Alignment from the `xxl` breakpoint up.
     ********************************************************/
    alignXxl?: TAlign
}
