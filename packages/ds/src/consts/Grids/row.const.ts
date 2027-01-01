import { ROW_GUTTER } from '../../enums/Grids/row.enum'

import type { TRowGutterRung } from '../../types/Grids/row.type'

/*********************************************************
 * ROW_GUTTER_RUNGS
 *
 * @description
 * Named gutter sizes accepted by the `gutters` prop of
 * `<origam-row>`; other values are read as lengths.
 ********************************************************/
export const ROW_GUTTER_RUNGS = Object.values(ROW_GUTTER) as ReadonlyArray<TRowGutterRung>
