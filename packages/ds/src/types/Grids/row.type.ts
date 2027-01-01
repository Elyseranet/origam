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
 ********************************************************/
export type TRowGutter = TRowGutterRung | TAnyString | number

/*********************************************************
 * TOrigamRow
 *
 * @description
 * Instance type of `<OrigamRow>`, for typing a template ref.
 ********************************************************/
export type TOrigamRow = InstanceType<typeof OrigamRow>
