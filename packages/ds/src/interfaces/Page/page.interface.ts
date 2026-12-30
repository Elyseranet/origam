import type {
    ICommonsComponentProps,
    ITagProps
} from '../Commons/commons.interface'
import type { IDimensionProps } from '../Commons/dimension.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'

/*********************************************************
 * IPageProps
 *
 * @description
 * `<OrigamPage>` is a structural column: header, content, footer.
 * No scroll, sticky or business behaviour.
 ********************************************************/
export interface IPageProps extends ICommonsComponentProps, ITagProps, IDimensionProps, IMarginProps, IPaddingProps {
    /*********************************************************
     * contentTag
     *
     * @description
     * Element wrapping the default slot. `main` by default, `div` when
     * the page itself is a `main`. Under `OrigamMain` it is always `div`.
     * Pass `div` when a native `<main>` already wraps the page.
     ********************************************************/
    contentTag?: string
}

export interface IPageSlots {
    header?: () => any
    default?: () => any
    footer?: () => any
}

export interface IPageEmits {}
