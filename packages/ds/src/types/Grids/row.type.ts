import OrigamRow from '../../components/Grids/OrigamRow.vue'
import type { TAnyString } from '../Commons/commons.type'
import {
    FLEX_DIRECTION,
    ROW_GUTTER
} from '../../enums/Grids/row.enum'

export type TFlexDirection = `${FLEX_DIRECTION}`

/*********************************************************
 * TRowGutterRung
 *
 * @description
 * Named gutter of a row: none, dense, default or comfortable.
 ********************************************************/
export type TRowGutterRung = `${ROW_GUTTER}`

/*********************************************************
 * TRowGutter
 *
 * @description
 * Gutter of a row: a named step, a number of pixels or any CSS length.
 *
 * @remarks
 * A named step goes through a utility class, a free length through
 * an inline declaration, as `color` and `rounded` do. Numbers are px
 * (`convertToUnit`).
 ********************************************************/
export type TRowGutter = TRowGutterRung |
    /*********************************************************
     * TAnyString
     *
     * @description
     * Any CSS length for the gutter.
     ********************************************************/
    TAnyString |
    /*********************************************************
     * number
     *
     * @description
     * The gutter in pixels.
     ********************************************************/
    number

/*********************************************************
 * TOrigamRow
 *
 * @description
 * Instance type of `<OrigamRow>`, for typing a template ref.
 ********************************************************/
export type TOrigamRow = InstanceType<typeof OrigamRow>
