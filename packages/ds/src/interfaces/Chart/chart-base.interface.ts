import type { IBgColorProps } from '../Commons/color.interface'
import type { IChartPoint } from './chart-point.interface'
import type { IChartSeries } from './chart-series.interface'
import type { ICommonsComponentProps } from '../Commons/commons.interface'
import type { IDimensionProps } from '../Commons/dimension.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IBorderProps } from '../Commons/border.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'
import type { ITypographyProps } from '../Commons/typography.interface'

import type { TChartLegendPosition } from '../../types/Chart/chart-legend.type'
import type { TIntent } from '../../types/Commons/intent.type'

/**
 * Props shared across every chart type. Per-type components
 * (`OrigamChartBar`, `OrigamChartLine`, `OrigamChartPie`, …) extend
 * this surface and layer their type-specific options on top
 * (`stacked` for bar/column, `smoothing` for line/area,
 * `donutHoleSize` for donut, etc.).
 *
 * The legacy `<OrigamChart>` (the universal variant-based component)
 * stays available for advanced consumers — it uses `IChartProps`
 * which is `IChartBaseProps + type + all type-specific options`.
 */
export interface IChartBaseProps
    extends ICommonsComponentProps,
        IDimensionProps,
        IMarginProps,
        IPaddingProps,
        IBorderProps,
        IRoundedProps,
        IElevationProps,
        IBgColorProps,
        Pick<ITypographyProps, 'fontSize' | 'fontWeight'> {
    /** Data series — one or more. Empty array renders the `#empty` slot. */
    series: Array<IChartSeries>
    /**
     * X axis labels (for line/area/bar/column/radar). Length should
     * match the longest series; missing entries fall back to the
     * numeric index. Ignored for pie / donut / scatter.
     */
    categories?: Array<string>
    /** Optional title rendered above the plotting area. */
    title?: string
    /** Optional subtitle rendered below the title. */
    subtitle?: string
    /**
     * Toggle the legend block. Default `true`.
     *
     * ⛔ #545 — has **no effect** on `OrigamChartGauge`: a gauge is a
     * single-value visualisation (only `series[0].data[0]` is read, extra
     * series are ignored) with no legend markup in its template at all.
     * Passing it warns once in dev builds (see `useUnsupportedProp`)
     * instead of silently doing nothing — same treatment as `colorScheme`
     * on Bullet/Candlestick/Heatmap/Map (#426).
     */
    showLegend?: boolean
    /**
     * Anchor of the legend block. Default `'bottom'`.
     *
     * ⛔ #545 — has **no effect** on `OrigamChartGauge`, for the same
     * reason as `showLegend` just above: no legend exists to anchor.
     */
    legendPosition?: TChartLegendPosition
    /**
     * Toggle the hover tooltip. Default `true`.
     *
     * ⛔ #545 — has **no effect** on `OrigamChartGauge`: no tooltip markup
     * exists in its template, and `IChartGaugeSlots` deliberately `Omit`s
     * the `tooltip` slot the base family would otherwise expose. Passing
     * it warns once in dev builds — same treatment as `colorScheme` (#426).
     */
    showTooltip?: boolean
    /**
     * Animate paths / bars / slices on first paint and on data
     * changes. Respects `prefers-reduced-motion`. Default `true`.
     */
    animated?: boolean
    /** Animation duration in ms. Default `600`. */
    animationDuration?: number
    /**
     * Palette used when a series does not pin its own `color`.
     * Pass intent strings (cycled in order) or raw CSS colours.
     * Default cycles through the 8 origam intents.
     *
     * ⛔ #426 — has **no effect** on `OrigamChartBullet`,
     * `OrigamChartCandlestick`, `OrigamChartHeatmap`: each has its own
     * colour model (uniform fill + range palette, binary bullish/bearish,
     * or continuous gradient). Passing it on those warns once in dev builds
     * (see `useUnsupportedProp`) instead of silently doing nothing.
     *
     * #1766 — `OrigamChartMap` reads it: first two entries become the
     * choropleth `colorRange`, first entry the `lineColor`, unless those
     * props are passed explicitly.
     */
    colorScheme?: Array<TIntent | string>
    /**
     * CSS `aspect-ratio` shortcut (`'16/9'`, `'4/3'`, `'1/1'`…). When
     * set, overrides `height` and lets the chart breathe with the
     * container width.
     */
    aspectRatio?: string
}

/**
 * Emits surfaced by every per-type chart component. Identical to
 * `IChartEmits` from the universal `<OrigamChart>` — the wrapper
 * components forward verbatim.
 */
export interface IChartBaseEmits {
    /** Mouse / keyboard activation on a data point. */
    (e: 'point-click', point: IChartPoint, originalEvent: MouseEvent | KeyboardEvent): void
    /** Click on a legend entry — pair with `series-toggle` for state. */
    (e: 'legend-click', series: IChartSeries, index: number): void
    /** Resulting visibility flip after a legend click. */
    (e: 'series-toggle', series: IChartSeries, visible: boolean): void
}

/**
 * Slot signatures shared across every per-type chart component.
 * Identical to `IChartSlots` from the universal `<OrigamChart>`.
 */
export interface IChartBaseSlots {
    /**
     * Replace the default tooltip body.
     * Sub-chart interfaces extend this with a narrower binding signature;
     * the parameter is typed `any` here so those overrides satisfy the
     * TypeScript function-parameter assignability check (TS2430).
     */
    tooltip?: (bindings: any) => any
    /** Replace one legend entry. */
    'legend-item'?: (bindings: { series: IChartSeries, index: number, visible: boolean }) => any
    /** Replace the title block (title + subtitle). */
    title?: () => any
    /** Render when `series` is empty / every series is hidden. */
    empty?: () => any
}
