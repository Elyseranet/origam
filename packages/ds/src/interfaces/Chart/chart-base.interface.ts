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
    /*********************************************************
     * showLegend
     *
     * @description
     * Toggles the legend block. The default depends on the chart type. The gauge chart
     * has no legend and ignores it.
     *
     * @remarks
     * Passing it to `OrigamChartGauge` warns once in dev
     * (`useUnsupportedProp`): the gauge reads only `series[0].data[0]`
     * and has no legend markup.
     ********************************************************/
    showLegend?: boolean
    /*********************************************************
     * legendPosition
     *
     * @description
     * Position of the legend block. Default `'bottom'`. Ignored by the gauge chart,
     * which has no legend.
     *
     * @remarks
     * Same reason as `showLegend`: the gauge has no legend to anchor.
     ********************************************************/
    legendPosition?: TChartLegendPosition
    /*********************************************************
     * showTooltip
     *
     * @description
     * Toggles the hover tooltip. Default `true`, `false` on sparklines. The gauge
     * chart has no tooltip and ignores it.
     *
     * @remarks
     * `IChartGaugeSlots` also `Omit`s the `tooltip` slot. Passing the
     * prop to the gauge warns once in dev.
     ********************************************************/
    showTooltip?: boolean
    /*********************************************************
     * animated
     *
     * @description
     * Animates shapes on first paint and on data changes, respecting
     * `prefers-reduced-motion`. Default `true`, `false` on sparklines.
     ********************************************************/
    animated?: boolean
    /** Animation duration in ms. Default `600`. */
    animationDuration?: number
    /*********************************************************
     * colorScheme
     *
     * @description
     * Colours cycled over series that set no `color`: intent names or CSS colours.
     * Ignored by the bullet, candlestick and heatmap charts; on the map chart the
     * first two entries colour the areas and the first the lines.
     *
     * @remarks
     * Bullet, candlestick and heatmap each have their own colour model
     * (uniform fill and range palette, bullish/bearish, continuous
     * gradient) and warn once in dev when given this prop. On the map,
     * an explicit `colorRange` or `lineColor` takes precedence.
     ********************************************************/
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
    /*********************************************************
     * tooltip
     *
     * @description
     * Replaces the default tooltip body.
     *
     * @remarks
     * The parameter is typed `any` so sub-chart interfaces can narrow
     * the binding: a stricter type here would fail the
     * function-parameter assignability check (TS2430).
     ********************************************************/
    tooltip?: (bindings: any) => any
    /** Replace one legend entry. */
    'legend-item'?: (bindings: { series: IChartSeries, index: number, visible: boolean }) => any
    /** Replace the title block (title + subtitle). */
    title?: () => any
    /** Render when `series` is empty / every series is hidden. */
    empty?: () => any
}
