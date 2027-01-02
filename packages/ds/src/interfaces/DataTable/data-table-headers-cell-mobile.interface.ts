import type { IAdjacentEmits } from '../Commons/adjacent.interface'
import type { IColorProps } from '../Commons/color.interface'
import type { ICommonsComponentProps } from '../Commons/commons.interface'
import type { IHeaderCellProps } from './header-cell-base.interface'
import type { IInternalDataTableHeader } from './data-table-header.interface'
import type { IInternalListItem } from '../List/list-children.interface'

/*********************************************************
 * IDataTableHeadersCellMobileProps / emits / slots
 *
 * @description
 * Props/emits/slots for `<OrigamDataTableHeadersCellMobile>` — the
 * only consumer. Split out of `interfaces/DataTable/headers.
 * interface.ts` under issue #364, which used to hold four distinct
 * component surfaces (Headers / HeadersCell / HeaderCell /
 * HeadersCellMobile) in one file.
 *
 * @description
 * Deliberately NOT `extends IAdjacentProps`. This cell has no
 * consumer-facing prepend/append icon prop — the `appendIcon` rendered
 * inside it is a purely internal computed (the multi-select checkbox
 * glyph, see `appendIcon` in `OrigamDataTableHeadersCellMobile.vue`)
 * forwarded to the nested `<OrigamSelect>`'s own `IAdjacentProps.appendIcon`.
 * There is no `prependIcon` counterpart because there is nothing for a
 * consumer to set — adding one would fabricate an API this component
 * doesn't have a use for.
 ********************************************************/
export interface IDataTableHeadersCellMobileProps extends ICommonsComponentProps, IHeaderCellProps, IColorProps {
    columns: Array<IInternalDataTableHeader>
    colspan?: number
}

/** Emits fired by `<OrigamDataTableHeadersCellMobile>` — clear button +
 *  prepend / append slot clicks. */
export interface IDataTableHeadersCellMobileEmits extends IAdjacentEmits {
    /** The clear button was clicked. */
    (e: 'click:clear', domEvent: MouseEvent): void
}

/** Scope forwarded on the `select.chip` slot — the underlying list item
 *  behind the chip, its index, and the draft props the default chip
 *  render would receive (spread them to keep the built-in click/close
 *  wiring when only restyling the chip). */
export interface IDataTableHeadersCellMobileChipSlot {
    /** Selected sort column the chip stands for. */
    item: IInternalListItem
    /** Position of the chip. */
    index: number
    /** Props to bind to the chip. */
    chipProps: Record<string, unknown>
}

/** Slot signatures for `<OrigamDataTableHeadersCellMobile>` — almost
 *  entirely pass-through onto the internal `<origam-select>` /
 *  `<origam-chip>` it renders (mobile "sort by" picker), so most slots
 *  carry no scope of their own; only `select.chip` exposes one. */
export interface IDataTableHeadersCellMobileSlots {
    /** Content before the sort select. */
    'select.prepend'?: () => any
    /** Loading indicator of the sort select. */
    'select.loader'?: () => any
    /** Content at the start, inside the sort select. */
    'select.prependInner'?: () => any
    /** Floating label of the sort select. */
    'select.floatingLabel'?: () => any
    /** Label of the sort select. */
    'select.label'?: () => any
    /** Prefix of the sort select. */
    'select.prefix'?: () => any
    /** Replaces a chip of the sort select. */
    'select.chip'?: (props: IDataTableHeadersCellMobileChipSlot) => any
    /** Replaces a selected value of the sort select. */
    'select.selection'?: (props: { item: IInternalListItem, index: number }) => any
    /** Content of the menu when there is no column. */
    'select.noData'?: () => any
    /** Content before the menu items. */
    'select.prependItem'?: () => any
    /** Replaces a menu item. */
    'select.item'?: () => any
    /** Content after the menu items. */
    'select.appendItem'?: () => any
    /** Suffix of the sort select. */
    'select.suffix'?: () => any
    /** Content at the end, inside the sort select. */
    'select.appendInner'?: () => any
    /** Replaces the clear button. */
    clear?: () => any
    /** Content after the sort select. */
    'select.append'?: () => any
    /** Content before the text of a chip. */
    'chip:prepend'?: () => any
    /** Text of a chip. */
    'chip:default'?: () => any
    /** Content after the text of a chip. */
    'chip:append'?: () => any
    /** Replaces the close icon of a chip. */
    'chip:close'?: () => any
    /** Replaces the selection mark of a chip. */
    'chip:filter'?: () => any
}
