import { ROW_GUTTER } from '../../enums/Grids/row.enum'

import type { TRowGutterRung } from '../../types/Grids/row.type'

/*********************************************************
 * ROW_GUTTER_RUNGS
 *
 * @description
 * Named gutter sizes accepted by the `gutters` prop of
 * `<origam-row>`; other values are read as lengths.
 *
 * @remarks
 * Derived from the enum, never written by hand, so a new `ROW_GUTTER` step
 * is recognised automatically.
 ********************************************************/
export const ROW_GUTTER_RUNGS = Object.values(ROW_GUTTER) as ReadonlyArray<TRowGutterRung>
