import OrigamSheet from '../../components/Sheet/OrigamSheet.vue'
import { SHEET_SNAP_ID } from '../../enums/Sheet/sheet.enum'

import type { TAnyString } from '../Commons/commons.type'

/*********************************************************
 * TOrigamSheet
 *
 * @description
 * Instance type of `<OrigamSheet>`, for typing a template ref.
 ********************************************************/
export type TOrigamSheet = InstanceType<typeof OrigamSheet>


/*********************************************************
 * TSheetSnapId
 *
 * @description
 * Identifier of a snap point of a swipeable bottom sheet: `closed`, `peek`,
 * `half`, `full` or your own.
 ********************************************************/

export type TSheetSnapId = `${SHEET_SNAP_ID}` |
    /*********************************************************
     * TAnyString
     *
     * @description
     * Id of a custom snap point.
     ********************************************************/
    TAnyString

/*********************************************************
 * TSheetSnapPoint
 *
 * @description
 * Snap point of a swipeable bottom sheet: its identifier and height (pixels or
 * CSS length).
 ********************************************************/
export type TSheetSnapPoint = {
    id: TSheetSnapId
    height: number | string
}
