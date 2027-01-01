import type { IBorderProps } from '../Commons/border.interface'
import type {
    IBgColorProps,
    IColorProps
} from '../Commons/color.interface'
import type {
    ICommonsComponentEmits,
    ICommonsComponentProps,
    ITagProps
} from '../Commons/commons.interface'
import type { IDensityProps } from '../Commons/density.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'
import type { ISizeProps } from '../Commons/size.interface'
import type { ITypographyProps } from '../Commons/typography.interface'

import type { TColor } from '../../types/Commons/color.type'
import type { TIcon } from '../../types/Icon/icon.type'

/*********************************************************
 * IPaginationProps
 *
 * @description
 * Props of `<OrigamPagination>`, a page navigation with first, previous,
 * next and last controls and an optional compact or "with info" layout.
 *
 * @remarks
 * Deliberately does not extend `IAdjacentProps`, which models one
 * leading/trailing pair around one piece of content: pagination has
 * four navigation icons with distinct roles. `prevIcon` / `nextIcon`
 * are forwarded as `prependIcon` / `appendIcon` to the internal
 * `<OrigamBtn>`.
 ********************************************************/
export interface IPaginationProps extends ICommonsComponentProps, ITagProps, IColorProps, IBgColorProps, IBorderProps, IRoundedProps, IPaddingProps, IMarginProps, IElevationProps, ISizeProps, IDensityProps, Pick<ITypographyProps, 'fontSize' | 'fontWeight'> {
    /*********************************************************
     * Colors the CURRENT page only (text / icon). `color` keeps painting
     * every button of the row; this one overrides it on the active page.
     ********************************************************/
    activeColor?: TColor
    /*********************************************************
     * Surface of the CURRENT page only. Falls back to `activeColor` when
     * only that one is set, like `bgColor` falls back to `color`.
     ********************************************************/
    activeBgColor?: TColor
    /*********************************************************
     * start
     *
     * @description
     * Number of the first page. Defaults to 1.
     ********************************************************/
    start?: number
    /*********************************************************
     * modelValue
     *
     * @description
     * Current page (`v-model`). Defaults to `start`.
     ********************************************************/
    modelValue?: number
    /*********************************************************
     * disabled
     *
     * @description
     * Disables every page button and navigation control.
     ********************************************************/
    disabled?: boolean
    /*********************************************************
     * length
     *
     * @description
     * Total number of pages. Defaults to 1.
     ********************************************************/
    length?: number | string
    /*********************************************************
     * totalVisible
     *
     * @description
     * Maximum number of page items, ellipses included. Computed from the
     * available width when unset.
     ********************************************************/
    totalVisible?: number | string
    /*********************************************************
     * firstIcon
     *
     * @description
     * Icon of the "first page" button.
     ********************************************************/
    firstIcon?: TIcon
    /*********************************************************
     * prevIcon
     *
     * @description
     * Icon of the "previous page" button.
     ********************************************************/
    prevIcon?: TIcon
    /*********************************************************
     * nextIcon
     *
     * @description
     * Icon of the "next page" button.
     ********************************************************/
    nextIcon?: TIcon
    /*********************************************************
     * lastIcon
     *
     * @description
     * Icon of the "last page" button.
     ********************************************************/
    lastIcon?: TIcon
    /*********************************************************
     * ariaLabel
     *
     * @description
     * Locale key of the accessible name of the navigation.
     ********************************************************/
    ariaLabel?: string
    /*********************************************************
     * pageAriaLabel
     *
     * @description
     * Locale key of the accessible name of a page button; receives the page
     * number.
     ********************************************************/
    pageAriaLabel?: string
    /*********************************************************
     * currentPageAriaLabel
     *
     * @description
     * Locale key of the accessible name of the current page button; receives the
     * page number.
     ********************************************************/
    currentPageAriaLabel?: string
    /*********************************************************
     * firstAriaLabel
     *
     * @description
     * Locale key of the accessible name of the "first page" button.
     ********************************************************/
    firstAriaLabel?: string
    /*********************************************************
     * previousAriaLabel
     *
     * @description
     * Locale key of the accessible name of the "previous page" button.
     ********************************************************/
    previousAriaLabel?: string
    /*********************************************************
     * nextAriaLabel
     *
     * @description
     * Locale key of the accessible name of the "next page" button.
     ********************************************************/
    nextAriaLabel?: string
    /*********************************************************
     * lastAriaLabel
     *
     * @description
     * Locale key of the accessible name of the "last page" button.
     ********************************************************/
    lastAriaLabel?: string
    /*********************************************************
     * ellipsis
     *
     * @description
     * Text shown in place of the skipped pages. Defaults to `'...'`.
     ********************************************************/
    ellipsis?: string
    /*********************************************************
     * showFirstLastPage
     *
     * @description
     * Shows the "first page" and "last page" buttons.
     ********************************************************/
    showFirstLastPage?: boolean
    /*********************************************************
     * showPrevNext
     *
     * @description
     * Shows the "previous page" and "next page" buttons. Defaults to `true`.
     ********************************************************/
    showPrevNext?: boolean
    /*********************************************************
     * compact
     *
     * @description
     * Replaces the page buttons with a number input showing the current page out
     * of `length`.
     ********************************************************/
    compact?: boolean
    /*********************************************************
     * pageText
     *
     * @description
     * Locale key of the word shown before the input in `compact` mode.
     ********************************************************/
    pageText?: string
    /*********************************************************
     * ofText
     *
     * @description
     * Locale key of the word shown between the input and the page count in
     * `compact` mode.
     ********************************************************/
    ofText?: string
    /*********************************************************
     * withInfo
     *
     * @description
     * Shows a "start-end of total" range label and text labels on the previous
     * and next buttons.
     ********************************************************/
    withInfo?: boolean
    /*********************************************************
     * total
     *
     * @description
     * Total number of items (not pages) used by the `withInfo` label. Defaults
     * to `length * perPage`.
     ********************************************************/
    total?: number | string
    /*********************************************************
     * perPage
     *
     * @description
     * Number of items per page, used to compute the `withInfo` range. Defaults
     * to 10.
     ********************************************************/
    perPage?: number | string
    /** i18n key for the `withInfo` label. Receives `{0}=start`, `{1}=end`, `{2}=total`. */
    infoText?: string
    /**
     * Label rendered next to the prev chevron in `withInfo` mode.
     * Default falls back to the `origam.pagination.previous` i18n key
     * (`"Previous"` in English). Useful for setting a translated label
     * inline without touching the locale catalogue.
     */
    previousText?: string
    /**
     * Label rendered next to the next chevron in `withInfo` mode.
     * Default falls back to the `origam.pagination.next` i18n key
     * (`"Next"` in English).
     */
    nextText?: string
    /**
     * aria-label for the compact mode page number `<input>`. Falls back to
     * the `origam.pagination.aria_label.page_number` i18n key.
     *
     * @default 'origam.pagination.aria_label.page_number'
     */
    pageNumberAriaLabel?: string
}

/** Emits fired by `<OrigamPagination>` — current page v-model + the four
 *  navigation shortcuts (first / prev / next / last). */
export interface IPaginationEmits extends ICommonsComponentEmits {
    /*********************************************************
     * first
     *
     * @description
     * Fired when the user navigates to the first page.
     ********************************************************/
    (e: 'first', value: number): void
    /*********************************************************
     * prev
     *
     * @description
     * Fired when the user navigates to the previous page.
     ********************************************************/
    (e: 'prev', value: number): void
    /*********************************************************
     * next
     *
     * @description
     * The next button was clicked.
     ********************************************************/
    (e: 'next', value: number): void
    /*********************************************************
     * last
     *
     * @description
     * Fired when the user navigates to the last page.
     ********************************************************/
    (e: 'last', value: number): void
}

/*********************************************************
 * IPaginationSlots
 *
 * @description
 * Slots of `<OrigamPagination>`. The navigation slots receive the props of
 * the button they replace; the page item slots receive nothing.
 *
 * @remarks
 * The navigation scope is a loose `Record` because the bag mixes
 * button props with internal wiring (`ref`, `onClick`, `ellipsis`).
 ********************************************************/
export interface IPaginationSlots {
    /*********************************************************
     * info
     *
     * @description
     * Replaces the `withInfo` range label; receives `start`, `end` and `total`.
     ********************************************************/
    info?: (data: { start: number, end: number, total: number }) => any
    /*********************************************************
     * first
     *
     * @description
     * Replaces the "first page" button; receives its props.
     ********************************************************/
    first?: (props: Record<string, unknown>) => any
    /*********************************************************
     * prev
     *
     * @description
     * Replaces the "previous page" button; receives its props.
     ********************************************************/
    prev?: (props: Record<string, unknown>) => any
    /*********************************************************
     * next
     *
     * @description
     * Replaces the "next page" button; receives its props.
     ********************************************************/
    next?: (props: Record<string, unknown>) => any
    /*********************************************************
     * last
     *
     * @description
     * Replaces the "last page" button; receives its props.
     ********************************************************/
    last?: (props: Record<string, unknown>) => any
    /*********************************************************
     * item
     *
     * @description
     * Replaces every page button that has no `item-{key}` slot of its own.
     ********************************************************/
    item?: () => any
    [key: `item-${string}`]: (() => any) | undefined
}
