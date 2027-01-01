import type { TAnyString } from '../../types/Commons/commons.type'
import type {
    TVariant,
    TVariantInput
} from '../../types/Commons/variant.type'

/*********************************************************
 * IActionVariantProps
 *
 * @description
 * Variant prop of action surfaces such as buttons: `text`, `flat`, `elevated`,
 * `tonal`, `outlined`, `plain` or `ghost`.
 ********************************************************/
export interface IActionVariantProps {
    /*********************************************************
     * variant
     *
     * @description
     * Visual style: `text`, `flat`, `elevated`, `tonal`, `outlined`, `plain` or
     * `ghost`.
     ********************************************************/
    variant?: TVariant | TAnyString
}

/*********************************************************
 * IInputVariantProps
 *
 * @description
 * Variant prop of fields: `underlined`, `filled`, `solo`, `outlined` or `plain`.
 ********************************************************/
export interface IInputVariantProps {
    /*********************************************************
     * variant
     *
     * @description
     * Field style: `underlined`, `filled`, `solo`, `outlined` or `plain`.
     ********************************************************/
    variant?: TVariantInput
}
