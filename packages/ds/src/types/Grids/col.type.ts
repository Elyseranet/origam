import OrigamCol from '../../components/Grids/OrigamCol.vue'
import { COLS } from '../../enums/Grids/col.enum'

export type TCols = `${COLS}` | true | 'auto'

/*********************************************************
 * TOrigamCol
 *
 * @description
 * Instance type of `<OrigamCol>`, for typing a template ref.
 ********************************************************/
export type TOrigamCol = InstanceType<typeof OrigamCol>
