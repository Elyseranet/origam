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

/*********************************************************
 * IPageSlots
 *
 * @description
 * Slots of `<OrigamPage>`.
 ********************************************************/
export interface IPageSlots {
    /*********************************************************
     * header
     *
     * @description
     * Content at the top of the page column.
     ********************************************************/
    header?: () => any
    /*********************************************************
     * default
     *
     * @description
     * Main content, wrapped in the `contentTag` element.
     ********************************************************/
    default?: () => any
    /*********************************************************
     * footer
     *
     * @description
     * Content at the bottom of the page column.
     ********************************************************/
    footer?: () => any
}

/*********************************************************
 * IPageEmits
 *
 * @description
 * Events of `<OrigamPage>`: none of its own.
 ********************************************************/
export interface IPageEmits {}
