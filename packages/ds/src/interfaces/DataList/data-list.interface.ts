import type { IAdjacentProps } from '../Commons/adjacent.interface'
import type { IBorderProps } from '../Commons/border.interface'
import type {
    IBgColorProps,
    IColorProps
} from '../Commons/color.interface'
import type { ICommonsComponentProps } from '../Commons/commons.interface'
import type { IDataListKVItem } from './data-list-kv-item.interface'
import type { IDataTextProps } from './data-text.interface'
import type { IDataTitleProps } from './data-title.interface'
import type { IDensityProps } from '../Commons/density.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'
import type { ITypographyProps } from '../Commons/typography.interface'

import type { TDataListMode } from '../../types/DataList/data-list.type'

export type { TDataListMode } from "../../types/DataList/data-list.type"

export interface IDataListProps extends ICommonsComponentProps, IAdjacentProps, IColorProps, IBgColorProps, IMarginProps, IPaddingProps, IDensityProps, IBorderProps, IRoundedProps, IElevationProps, Pick<ITypographyProps, 'fontSize' | 'fontWeight' | 'lineHeight' | 'letterSpacing'> {
    /**
     * Selects the layout. Defaults to `"avatar"` so existing call sites
     * keep their current rendering. Set to `"kv"` for the PDF-aligned
     * key/value rows.
     */
    mode?: TDataListMode
    /**
     * Source list. The runtime shape is gated by `mode`:
     *   • `mode="avatar"` → array (or keyed object) of {@link IDataItem};
     *   • `mode="kv"`     → array (or keyed object) of {@link IDataListKVItem}.
     *
     * The TS union accepts both — the component branches on `mode` to
     * decide which renderer takes over.
     */
    items?:
        | Array<IDataItem>
        | { [key: string]: IDataItem }
        | Array<IDataListKVItem>
        | { [key: string]: IDataListKVItem }
}

export interface IDataItem extends IAdjacentProps {
    title?: IDataTitleProps
    text?: Array<IDataTextProps> | { [key: string]: IDataTextProps }
}

/*********************************************************
 * IDataListEmits
 *
 * @description
 * `<OrigamDataList>` emits nothing: both layouts are purely presentational
 * and driven by the `items` prop.
 *
 * @remarks
 * The emits interface is left empty and does not extend
 * `ICommonsComponentEmits`, which would declare a phantom
 * `update:modelValue`.
 ********************************************************/
export interface IDataListEmits {}

/*********************************************************
 * IDataListSlots
 *
 * @description
 * Slots of `<OrigamDataList>`. Per-row variants prefixed with `item-{index}`
 * take precedence over the unindexed ones.
 *
 * @remarks
 * Per-row names are only known at runtime, hence the
 * template-literal signatures next to the unindexed fallbacks. Both
 * layouts share `default` with a different scope, so it is typed as
 * the union.
 ********************************************************/
export interface IDataListSlots {
    /*****************************************************
     * default
     *
     * @description
     * Replaces the whole list content; receives `items`.
     ****************************************************/
    default?: (data: { items: Array<IDataItem> } | { items: Array<IDataListKVItem> }) => any
    /*****************************************************
     * key
     *
     * @description
     * Content of the key cell in `kv` mode.
     ****************************************************/
    key?: (data: { key: string, item: IDataListKVItem, index: number }) => any
    /*****************************************************
     * value
     *
     * @description
     * Content of the value cell in `kv` mode.
     ****************************************************/
    value?: (data: { key: string, value: IDataListKVItem['value'], item: IDataListKVItem, index: number }) => any
    /*****************************************************
     * item
     *
     * @description
     * Replaces one row in `avatar` mode.
     ****************************************************/
    item?: (data: { item: IDataItem, index: number }) => any
    /*********************************************************
     * item.title
     *
     * @description
     * Title of an item.
     ********************************************************/
    'item.title'?: (data: Record<string, unknown>) => any
    /*********************************************************
     * item.title.append
     *
     * @description
     * Content after the title of an item.
     ********************************************************/
    'item.title.append'?: () => any
    /*********************************************************
     * item.title.prepend
     *
     * @description
     * Content before the title of an item.
     ********************************************************/
    'item.title.prepend'?: () => any
    /*********************************************************
     * item.text
     *
     * @description
     * Text of an item.
     ********************************************************/
    'item.text'?: () => any
    /*****************************************************
     * item.text.append
     *
     * @description
     * Appended content of each text line in `avatar` mode.
     ****************************************************/
    'item.text.append'?: () => any
    /*****************************************************
     * item.text.prepend
     *
     * @description
     * Prepended content of each text line in `avatar` mode.
     ****************************************************/
    'item.text.prepend'?: () => any
    [key: `item-${number}.key`]: ((data: { key: string, item: IDataListKVItem, index: number }) => any) | undefined
    [key: `item-${number}.value`]: ((data: { key: string, value: IDataListKVItem['value'], item: IDataListKVItem, index: number }) => any) | undefined
    [key: `item-${number}.title.append`]: (() => any) | undefined
    [key: `item-${number}.title.prepend`]: (() => any) | undefined
    [key: `item-${number}.title`]: ((data: Record<string, unknown>) => any) | undefined
    [key: `item-${number}.text.append`]: (() => any) | undefined
    [key: `item-${number}.text.prepend`]: (() => any) | undefined
    [key: `item-${number}.text`]: (() => any) | undefined
    [key: `item-${number}`]: ((data: { item: IDataItem, index: number }) => any) | undefined
}
