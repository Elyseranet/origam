import type { IBgColorProps } from '../Commons/color.interface'
import type { IChartAnnotation } from './chart-annotation.interface'
import type { IChartDrilldownProps } from './chart-drilldown.interface'
import type { IChartPlotBand } from './chart-plot-band.interface'
import type { IChartPlotLine } from './chart-plot-line.interface'
import type { IChartPoint } from './chart-point.interface'
import type { IChartSecondaryYAxis } from './chart-axis.interface'
import type { IChartSeries } from './chart-series.interface'
import type { ICommonsComponentProps } from '../Commons/commons.interface'
import type { IDimensionProps } from '../Commons/dimension.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IBorderProps } from '../Commons/border.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'

import type { TChartLegendPosition } from '../../types/Chart/chart-legend.type'
import type {
    TChartSmoothing,
    TChartStacking,
    TChartType,
    TPathPoint
} from '../../types/Chart/chart.type'
import type { TIntent } from '../../types/Commons/intent.type'
import type { TAnyString } from '../../types/Commons/commons.type'

/**
 * Props accepted by `<OrigamChart>`. Single component for eight
 * visualisation primitives — the `type` prop selects the path
 * generator inside `useChart`. Defaults are inlined in the SFC via
 * `withDefaults(defineProps<IChartProps>(), { … })` per the
 * project's "literals-only" rule.
 */
export interface IChartProps
    extends ICommonsComponentProps,
        IDimensionProps,
        IMarginProps,
        IPaddingProps,
        IBorderProps,
        IRoundedProps,
        IElevationProps,
        IBgColorProps {
    /** Visualisation primitive. Default `'line'`. */
    type?: TChartType
    /** Data series — one or more. Empty array renders the `#empty` slot. */
    series: Array<IChartSeries>
    /**
     * X axis labels (for line/area/bar/column/radar). Length should
     * match the longest series; missing entries fall back to the
     * numeric index.
     */
    categories?: Array<string>
    /** Optional title rendered above the plotting area. */
    title?: string
    /** Optional subtitle rendered below the title. */
    subtitle?: string
    /** Toggle the legend block. Default `true`. */
    showLegend?: boolean
    /** Anchor of the legend block. Default `'bottom'`. */
    legendPosition?: TChartLegendPosition
    /** Toggle the hover tooltip. Default `true`. */
    showTooltip?: boolean
    /**
     * Render grid lines behind the plot. Ignored for pie/donut/radar.
     * Default `true`.
     */
    showGrid?: boolean
    /** Render X / Y axes + tick labels. Ignored for pie/donut. Default `true`. */
    showAxis?: boolean
    /**
     * Animate paths / bars / slices on first paint and on data
     * changes. Respects `prefers-reduced-motion`. Default `true`.
     */
    animated?: boolean
    /** Animation duration in ms. Default `600`. */
    animationDuration?: number
    /** Stack series on `bar` / `column`. Default `false`. */
    stacked?: boolean
    /**
     * Stacking mode applied when `stacked=true`.
     *
     * - `'normal'`  — raw absolute values (default, matches pre-v2
     *                 `stacked=true` behaviour).
     * - `'percent'` — every stack is normalised to 100 %; Y-axis
     *                 fixed at `0 → 100`, tick labels use `${v}%`.
     */
    stacking?: TChartStacking
    /**
     * Inner-radius proportion for `donut`. `0` collapses to a pie,
     * `1` to a ring of zero thickness. Default `0.6` when
     * `type === 'donut'`, ignored otherwise.
     */
    donutHoleSize?: number
    /**
     * Palette used when a series does not pin its own `color`.
     * Pass intent strings (cycled in order) or raw CSS colours.
     * Default cycles through the 8 origam intents.
     *
     * ⛔ #426 — has **no effect** when `type` resolves to `'bullet'`,
     * `'candlestick'`, `'heatmap'`, or `'map'` (delegated to
     * `OrigamChartBullet` / `OrigamChartCandlestick` /
     * `OrigamChartHeatmap` / `OrigamChartMap` — see their own
     * `colorScheme` JSDoc in `chart-base.interface.ts`).
     */
    colorScheme?: Array<TIntent | string>
    /** Formatter applied to X-axis tick labels. */
    xAxisFormat?: (value: string | number) => string
    /** Formatter applied to Y-axis tick labels. */
    yAxisFormat?: (value: number) => string
    /**
     * CSS `aspect-ratio` shortcut (`'16/9'`, `'4/3'`, `'1/1'`…). When
     * set, overrides `height` and lets the chart breathe with the
     * container width.
     */
    aspectRatio?: string
    /**
     * Smoothing strategy for line/area. Default `'none'` —
     * Cartesian segments between points. `'curve'` uses cubic
     * Bezier with Catmull-Rom tangents.
     */
    smoothing?: TChartSmoothing
    /**
     * Override the auto-computed Y min. Useful when the data
     * starts well above zero and you want the visual baseline.
     */
    yMin?: number
    /** Override the auto-computed Y max. */
    yMax?: number
    /**
     * Lower bound of the gauge range. Ignored unless `type='gauge'`.
     * Default `0`.
     */
    gaugeMin?: number
    /**
     * Upper bound of the gauge range. Ignored unless `type='gauge'`.
     * Default `100`.
     */
    gaugeMax?: number
    /**
     * Optional unit appended to the gauge centre label
     * (e.g. `'%'`, `' km/h'`). Ignored unless `type='gauge'`.
     */
    gaugeUnit?: string
    /**
     * Coloured rectangular zones drawn behind (or above) the chart
     * data. Forwarded to `<OrigamChartCartesian>` only — ignored for
     * polar / radar / gauge families.
     */
    plotBands?: Array<IChartPlotBand>
    /**
     * Threshold lines drawn at a fixed axis value. Forwarded to
     * `<OrigamChartCartesian>` only — ignored for polar / radar / gauge.
     */
    plotLines?: Array<IChartPlotLine>
    /**
     * Overlay annotations drawn on top of the series layer. Forwarded to
     * `<OrigamChartCartesian>` only — ignored for polar / radar / gauge /
     * other non-cartesian families. Annotations are positioned in data
     * coordinates. Four kinds: `'arrow'`, `'label'`, `'circle'`, `'bracket'`.
     */
    annotations?: Array<IChartAnnotation>
    /**
     * Drilldown configuration forwarded to `<OrigamChartCartesian>` and
     * `<OrigamChartPolar>`. Ignored by other families (radar, gauge, …).
     */
    drilldown?: IChartDrilldownProps
    /**
     * Secondary (right-hand) Y axis configuration. Forwarded to
     * `<OrigamChartCartesian>` only — ignored for other families.
     * When absent the engine ignores `series.yAxis === 1` assignments.
     */
    secondaryYAxis?: IChartSecondaryYAxis
}

/**
 * Emits surfaced by `<OrigamChart>`. All payloads are plain
 * serialisable data (no DOM refs), so callers can forward to a
 * store / websocket / analytics layer without unwrapping.
 */
export interface IChartEmits {
    /** Mouse / keyboard activation on a data point. */
    (e: 'point-click', point: IChartPoint, originalEvent: MouseEvent | KeyboardEvent): void
    /** Click on a legend entry — pair with `series-toggle` for state. */
    (e: 'legend-click', series: IChartSeries, index: number): void
    /** Resulting visibility flip after a legend click. */
    (e: 'series-toggle', series: IChartSeries, visible: boolean): void
}

/**
 * Signature d'index volontaire. `<OrigamChart>` est un passthrough
 * dynamique : le template forwarde tout slot nomme que le consommateur
 * fournit (`v-for="(_, name) in $slots"`), pas seulement `tooltip` /
 * `legend-item` / `title` / `empty`. Une interface **vide** y serait a
 * la fois **fausse** (elle affirmerait que le composant n'accepte
 * aucun slot) et **incompilable** — `v-for` sur `$slots` indexe avec
 * une chaine, et TS leve `TS7053` sans signature d'index. La laxite de
 * cette signature est inherente au passthrough, ce n'est pas un
 * raccourci. Pour la surface reellement acceptee en aval, lire
 * l'interface de slots du composant enfant actif (`IChartBaseSlots`
 * dans `chart-base.interface.ts`, partagee par chaque famille
 * cartesian / polar / radar / gauge / …).
 */
export interface IChartSlots {
    [name: string]: ((props: any) => any) | undefined
}

/**
 * Single tick rendered along an axis. `position` is the SVG
 * pixel coordinate, `label` the already-formatted string.
 */
export interface IChartTick {
    position: number
    label: string
    value: number | string
}

/**
 * Pair of pixel-mapping functions. Pure — produced from the data
 * range + viewBox size; safe to call from inside computeds.
 */
export interface IChartScales {
    x: (value: number | string, dataIndex?: number, categoryCount?: number) => number
    y: (value: number) => number
}

/**
 * Output of `useChart` — one path descriptor per series (per
 * data point for bar/column/scatter/pie). The component renders
 * each entry inside a `<g>` according to `kind`.
 */
export interface IChartPath {
    seriesIndex: number
    /**
     * SVG element kind to emit. `path` for line/area/pie/donut/
     * radar, `rect` for bar/column, `circle` for scatter +
     * line/area markers.
     */
    kind: 'path' | 'rect' | 'circle' | 'polygon'
    /** Pre-computed `d` attribute for `kind === 'path' | 'polygon'`. */
    d?: string
    /** Geometry for `kind === 'rect'`. */
    rect?: { x: number, y: number, width: number, height: number }
    /** Geometry for `kind === 'circle'`. */
    circle?: { cx: number, cy: number, r: number }
    /** Resolved CSS colour string. */
    color: string
    /** Original series reference (for tooltip / legend). */
    series: IChartSeries
    /** Optional data index when the path represents a single point. */
    dataIndex?: number
    /** Length of the path (used by stroke-dashoffset animation). */
    pathLength?: number
    /**
     * Sub-kind for `kind === 'path'`. Area charts emit two paths per
     * series — the filled area down to the baseline (`variant: 'fill'`)
     * and the overlaid stroke (`variant: 'stroke'`). The component reads
     * the variant to decide whether to paint `fill` or `stroke`.
     */
    variant?: 'fill' | 'stroke'
}

/**
 * Aggregated legend entry — one per series. Pre-resolved colour
 * so the legend doesn't have to re-look-up the palette.
 */
export interface IChartLegendItem {
    series: IChartSeries
    index: number
    color: string
    visible: boolean
}

/**
 * Strict, defaulted options consumed by `useChart`. The SFC
 * derives this from props via thunks so the composable stays
 * reactive without owning the prop reference.
 */
export interface IUseChartOptions {
    type: () => TChartType
    series: () => Array<IChartSeries>
    categories: () => Array<string>
    stacked: () => boolean
    /**
     * Stacking mode when `stacked()` is `true`. Optional — defaults
     * to `'normal'` so callers that don't expose the prop yet are
     * unaffected.
     */
    stacking?: () => TChartStacking
    donutHoleSize: () => number
    colorScheme: () => Array<TIntent | string>
    smoothing: () => TChartSmoothing
    yMin: () => number | undefined
    yMax: () => number | undefined
    width: () => number
    height: () => number
    padding: () => { top: number, right: number, bottom: number, left: number }
    /**
     * Per-label hidden set. Used by the single-pie / donut path to
     * skip slices whose category label was toggled OFF in the
     * legend. Cartesian / radar / gauge / multi-pie use `series.visible`
     * for the same purpose; this option exists for the pie/donut
     * "category as slice" mode where there's no per-slice series to
     * attach visibility to. Optional — defaults to an empty Set.
     */
    hiddenLabels?: () => Set<string>
    /**
     * Secondary (right-hand) Y axis configuration. Optional — when
     * absent the engine ignores `series.yAxis === 1` assignments and
     * plots everything against the primary left axis.
     */
    secondaryYAxis?: () => IChartSecondaryYAxis | undefined
}

/*********************************************************
 * IChartYRange
 *
 * @description
 * Value bounds of the Y axis, as computed from the series data.
 ********************************************************/
export interface IChartYRange {
    /*********************************************************
     * min
     *
     * @description
     * Lowest value of the Y axis.
     ********************************************************/
    min: number
    /*********************************************************
     * max
     *
     * @description
     * Highest value of the Y axis.
     ********************************************************/
    max: number
}

/*********************************************************
 * IChartNormalisedPoint
 *
 * @description
 * Data point in the single shape the path builders read, whether the series entry was
 * a number or an object.
 ********************************************************/
export interface IChartNormalisedPoint {
    /*********************************************************
     * x
     *
     * @description
     * Horizontal value: the entry `x`, or its index when the entry is a plain number.
     ********************************************************/
    x: number | string
    /*********************************************************
     * y
     *
     * @description
     * Vertical value of the point.
     ********************************************************/
    y: number
    /*********************************************************
     * z
     *
     * @description
     * Third dimension, used to size the circles of a scatter series.
     ********************************************************/
    z?: number
    /*********************************************************
     * dataIndex
     *
     * @description
     * Position of the point in the series data.
     ********************************************************/
    dataIndex: number
}

/*********************************************************
 * IChartIndexedSeries
 *
 * @description
 * A series paired with its position in the original `series` array.
 ********************************************************/
export interface IChartIndexedSeries {
    /*********************************************************
     * s
     *
     * @description
     * The series.
     ********************************************************/
    s: IChartSeries
    /*********************************************************
     * i
     *
     * @description
     * Index of the series in the original array, kept when hidden series are filtered
     * out.
     ********************************************************/
    i: number
}

/*********************************************************
 * IChartPlotRect
 *
 * @description
 * Plotting area in viewBox coordinates, once the padding is removed.
 ********************************************************/
export interface IChartPlotRect {
    /*********************************************************
     * x0
     *
     * @description
     * Left edge of the plotting area.
     ********************************************************/
    x0: number
    /*********************************************************
     * y0
     *
     * @description
     * Top edge of the plotting area.
     ********************************************************/
    y0: number
    /*********************************************************
     * x1
     *
     * @description
     * Right edge of the plotting area.
     ********************************************************/
    x1: number
    /*********************************************************
     * y1
     *
     * @description
     * Bottom edge of the plotting area.
     ********************************************************/
    y1: number
    /*********************************************************
     * cx
     *
     * @description
     * Horizontal centre of the plotting area.
     ********************************************************/
    cx: number
    /*********************************************************
     * cy
     *
     * @description
     * Vertical centre of the plotting area.
     ********************************************************/
    cy: number
}

/*********************************************************
 * IChartSeriesPathFrame
 *
 * @description
 * Inputs common to the builders that turn one series into SVG shapes.
 ********************************************************/
export interface IChartSeriesPathFrame {
    /*********************************************************
     * series
     *
     * @description
     * Series being drawn.
     ********************************************************/
    series: IChartSeries
    /*********************************************************
     * seriesIdx
     *
     * @description
     * Index of the series in the `series` array.
     ********************************************************/
    seriesIdx: number
    /*********************************************************
     * color
     *
     * @description
     * Resolved CSS colour of the series.
     ********************************************************/
    color: string
    /*********************************************************
     * kind
     *
     * @description
     * Chart type used to draw this series.
     ********************************************************/
    kind: TChartType
    /*********************************************************
     * normalised
     *
     * @description
     * Data points of the series, all in the same object shape.
     ********************************************************/
    normalised: Array<IChartNormalisedPoint>
    /*********************************************************
     * yFn
     *
     * @description
     * Converts a data value into a vertical pixel coordinate.
     ********************************************************/
    yFn: (value: number) => number
}

/*********************************************************
 * IChartLinePathFrame
 *
 * @description
 * Inputs needed to draw a line or area series.
 ********************************************************/
export interface IChartLinePathFrame extends IChartSeriesPathFrame {
    /*********************************************************
     * pts
     *
     * @description
     * Pixel coordinates of the points, in drawing order.
     ********************************************************/
    pts: Array<TPathPoint>
    /*********************************************************
     * smoothing
     *
     * @description
     * Smoothing applied to the line.
     ********************************************************/
    smoothing: TChartSmoothing
    /*********************************************************
     * baseline
     *
     * @description
     * Vertical pixel coordinate down to which an area is filled.
     ********************************************************/
    baseline: number
}

/*********************************************************
 * IChartLineGeometry
 *
 * @description
 * Path of a line, with the information needed to close it into an area.
 ********************************************************/
export interface IChartLineGeometry {
    /*********************************************************
     * dLine
     *
     * @description
     * SVG `d` attribute of the line.
     ********************************************************/
    dLine: string
    /*********************************************************
     * areaMode
     *
     * @description
     * How the area path follows the line: `false` for straight segments, `true` for a
     * curve, `'monotone'` or `'stepped'`.
     ********************************************************/
    areaMode: boolean | 'monotone' | 'stepped'
}

/*********************************************************
 * IChartBarPathFrame
 *
 * @description
 * Inputs needed to draw the bars or columns of one series.
 ********************************************************/
export interface IChartBarPathFrame extends IChartSeriesPathFrame {
    /*********************************************************
     * plot
     *
     * @description
     * Plotting area the bars are laid out in.
     ********************************************************/
    plot: IChartPlotRect
    /*********************************************************
     * groupCount
     *
     * @description
     * Number of slots along the category axis.
     ********************************************************/
    groupCount: number
    /*********************************************************
     * visibleCount
     *
     * @description
     * Number of visible series sharing each slot.
     ********************************************************/
    visibleCount: number
    /*********************************************************
     * visibleIdxInGroup
     *
     * @description
     * Rank of this series among the visible ones, which places its bar inside the
     * slot.
     ********************************************************/
    visibleIdxInGroup: number
    /*********************************************************
     * stacked
     *
     * @description
     * Stacks the series in one bar per slot instead of placing them side by side.
     ********************************************************/
    stacked: boolean
    /*********************************************************
     * isPercent
     *
     * @description
     * Draws each stack as percentages of its total.
     ********************************************************/
    isPercent: boolean
    /*********************************************************
     * stackOffsets
     *
     * @description
     * Value already stacked below this series, one entry per data point.
     ********************************************************/
    stackOffsets: Array<number>
    /*********************************************************
     * percentShares
     *
     * @description
     * Share of each data point in its stack, used in percent mode.
     ********************************************************/
    percentShares?: Array<number>
    /*********************************************************
     * yRange
     *
     * @description
     * Value bounds of the Y axis.
     ********************************************************/
    yRange: IChartYRange
}

/*********************************************************
 * IChartScatterPathFrame
 *
 * @description
 * Inputs needed to draw a scatter series.
 ********************************************************/
export interface IChartScatterPathFrame extends IChartSeriesPathFrame {
    /*********************************************************
     * plot
     *
     * @description
     * Plotting area the points are projected into.
     ********************************************************/
    plot: IChartPlotRect
    /*********************************************************
     * scatterSeries
     *
     * @description
     * All the scatter series, so they share the same X and size scales.
     ********************************************************/
    scatterSeries: Array<IChartSeries>
}

/*********************************************************
 * IChartRadarPathFrame
 *
 * @description
 * Inputs needed to draw a radar series.
 ********************************************************/
export interface IChartRadarPathFrame extends IChartSeriesPathFrame {
    /*********************************************************
     * plot
     *
     * @description
     * Plotting area that gives the centre and radius of the radar.
     ********************************************************/
    plot: IChartPlotRect
    /*********************************************************
     * axes
     *
     * @description
     * Number of radar spokes.
     ********************************************************/
    axes: number
    /*********************************************************
     * yRange
     *
     * @description
     * Value bounds mapped from the centre to the outer edge.
     ********************************************************/
    yRange: IChartYRange
}

/*********************************************************
 * IChartPieFrame
 *
 * @description
 * Inputs needed to draw a pie or donut, with one ring per visible series.
 ********************************************************/
export interface IChartPieFrame {
    /*********************************************************
     * series
     *
     * @description
     * All the series, used to find the original index of each ring.
     ********************************************************/
    series: Array<IChartSeries>
    /*********************************************************
     * pieSeriesList
     *
     * @description
     * Series drawn as rings, from the inside out.
     ********************************************************/
    pieSeriesList: Array<IChartSeries>
    /*********************************************************
     * plot
     *
     * @description
     * Plotting area that gives the centre and radius of the pie.
     ********************************************************/
    plot: IChartPlotRect
    /*********************************************************
     * isDonut
     *
     * @description
     * Leaves a hole in the middle of the chart.
     ********************************************************/
    isDonut: boolean
    /*********************************************************
     * donutHoleSize
     *
     * @description
     * Radius of the hole as a fraction of the outer radius.
     ********************************************************/
    donutHoleSize: number
    /*********************************************************
     * scheme
     *
     * @description
     * Colours cycled over the slices of series that set no colour.
     ********************************************************/
    scheme: Array<TIntent | TAnyString>
    /*********************************************************
     * hidden
     *
     * @description
     * Slice labels switched off in the legend; applies when a single ring is shown.
     ********************************************************/
    hidden: Set<string>
    /*********************************************************
     * categories
     *
     * @description
     * Labels of the slices.
     ********************************************************/
    categories: Array<string>
}
