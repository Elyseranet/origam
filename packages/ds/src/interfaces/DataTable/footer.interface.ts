import type { IAdjacentSlots } from '../Commons/adjacent.interface'
import type { IAlignProps } from '../Commons/align.interface'
import type { IColorProps } from '../Commons/color.interface'
import type { ICommonsComponentProps } from '../Commons/commons.interface'
import type { IPaddingProps } from '../Commons/padding.interface'

import type { TIcon } from '../../types/Icon/icon.type'

export interface IDataTableFooterProps extends ICommonsComponentProps, IColorProps, IPaddingProps, IAlignProps {
    /*****************************************************
     * prevIcon
     *
     * @description
     * Icon of the previous page button.
     ****************************************************/
    prevIcon?: TIcon
    /*****************************************************
     * nextIcon
     *
     * @description
     * Icon of the next page button.
     ****************************************************/
    nextIcon?: TIcon
    /*****************************************************
     * firstIcon
     *
     * @description
     * Icon of the first page button.
     ****************************************************/
    firstIcon?: TIcon
    /*****************************************************
     * lastIcon
     *
     * @description
     * Icon of the last page button.
     ****************************************************/
    lastIcon?: TIcon
    /*****************************************************
     * itemsPerPageText
     *
     * @description
     * Label of the items-per-page select, as a locale key or plain text.
     ****************************************************/
    itemsPerPageText?: string
    /*****************************************************
     * pageText
     *
     * @description
     * Range summary, as a locale key or plain text; `{0}`, `{1}` and `{2}` are
     * the first item, last item and total.
     ****************************************************/
    pageText?: string
    /*****************************************************
     * firstPageLabel
     *
     * @description
     * Accessible label of the first page button.
     ****************************************************/
    firstPageLabel?: string
    /*****************************************************
     * prevPageLabel
     *
     * @description
     * Accessible label of the previous page button.
     ****************************************************/
    prevPageLabel?: string
    /*****************************************************
     * nextPageLabel
     *
     * @description
     * Accessible label of the next page button.
     ****************************************************/
    nextPageLabel?: string
    /*****************************************************
     * lastPageLabel
     *
     * @description
     * Accessible label of the last page button.
     ****************************************************/
    lastPageLabel?: string
    /*****************************************************
     * itemsPerPageOptions
     *
     * @description
     * Choices of the items-per-page select, as numbers or `{ title, value }`
     * objects; `-1` means all. Defaults to 10, 25, 50, 100 and all.
     ****************************************************/
    itemsPerPageOptions?: Array<number | { title: string, value: number }>
    /*****************************************************
     * showCurrentPage
     *
     * @description
     * When `true` (default) no page number is shown between the arrow buttons;
     * `false` shows the current page number.
     ****************************************************/
    showCurrentPage?: boolean
}

/** Slot signatures for `<OrigamDataTableFooter>` — both `prepend` and
 *  `append` render with no scope (bracket the items-per-page / pagination
 *  row), so the shared `IAdjacentSlots` contract applies unchanged. */
export interface IDataTableFooterSlots extends IAdjacentSlots {
}

/*********************************************************
 * IDataTableFooterEmits
 *
 * @description
 * `<OrigamDataTableFooter>` delegates every interaction to the nested
 * `<origam-select>` / `<origam-pagination>` (both handled internally
 * via composables) — nothing is emitted upward.
 ********************************************************/
export interface IDataTableFooterEmits {}
