import {
    computed,
    type ComputedRef,
    ref,
    type Ref
} from 'vue'

import type { IChartAnnotation, IChartAnnotationGeo } from '../../interfaces/Chart/chart-annotation.interface'
import type { IChartPlotBand } from '../../interfaces/Chart/chart-plot-band.interface'
import type { IChartPlotLine } from '../../interfaces/Chart/chart-plot-line.interface'
import type { IChartPoint } from '../../interfaces/Chart/chart-point.interface'
import type { IChartSeries } from '../../interfaces/Chart/chart-series.interface'
import type {
    IChartBarPathFrame,
    IChartIndexedSeries,
    IChartLegendItem,
    IChartLineGeometry,
    IChartLinePathFrame,
    IChartNormalisedPoint,
    IChartPath,
    IChartPieFrame,
    IChartRadarPathFrame,
    IChartScales,
    IChartScatterPathFrame,
    IChartSeriesPathFrame,
    IChartTick,
    IChartYRange,
    IUseChartOptions
} from '../../interfaces/Chart/chart.interface'

import type { TChartSmoothing, TChartStacking, TChartType } from '../../types/Chart/chart.type'
import type { TAnyString } from '../../types/Commons/commons.type'
import type { TIntent } from '../../types/Commons/intent.type'

import { CHART_SMOOTHING, CHART_STACKING, CHART_TYPE } from '../../enums/Chart/chart.enum'
import { INTENT } from '../../enums/Commons/intent.enum'

import {
    arcPath,
    areaPath,
    linePath,
    monotonePath,
    pathLength as computePathLength,
    steppedPathLength,
    polarToCartesian,
    polygonPath,
    smoothPath,
    steppedPath,
    type TPathPoint
} from '../../utils/Chart/path.util'

import {
    CHART_ANNOTATION_ARROWHEAD_MIN_SIZE,
    CHART_ANNOTATION_ARROWHEAD_PRECISION,
    CHART_ANNOTATION_ARROWHEAD_SPREAD,
    CHART_ANNOTATION_ARROWHEAD_WIDTH_FACTOR,
    CHART_ANNOTATION_DEFAULT_DY,
    CHART_ANNOTATION_DEFAULT_RADIUS,
    CHART_ANNOTATION_DEFAULT_WIDTH,
    CHART_ANNOTATION_LABEL_CHAR_WIDTH,
    CHART_ANNOTATION_LABEL_HEIGHT,
    CHART_ANNOTATION_LABEL_MIN_WIDTH,
    CHART_ANNOTATION_LABEL_PADDING,
    CHART_BAR_SLOT_FILL_RATIO,
    CHART_COLOR_FALLBACK,
    CHART_DASH_ARRAY_DASHED,
    CHART_DASH_ARRAY_DOTTED,
    CHART_DASH_ARRAY_SOLID,
    CHART_DEFAULT_PALETTE,
    CHART_EPSILON,
    CHART_NICE_STEP_LADDER,
    CHART_PERCENT_MAX,
    CHART_PERCENT_MIN,
    CHART_PERCENT_TICK_STEP,
    CHART_PIE_MIN_RADIUS,
    CHART_PIE_RADIUS_INSET,
    CHART_PLOT_BAND_DEFAULT_OPACITY,
    CHART_PLOT_LINE_DEFAULT_WIDTH,
    CHART_PLOT_LINE_LABEL_OFFSET,
    CHART_PLOT_LINE_LABEL_TOP_OFFSET,
    CHART_POINT_MARKER_RADIUS,
    CHART_RADAR_MARKER_RADIUS,
    CHART_RADAR_MIN_RADIUS,
    CHART_RADAR_RADIUS_INSET,
    CHART_SCATTER_DEFAULT_RADIUS,
    CHART_SCATTER_MAX_RADIUS,
    CHART_SCATTER_MIN_RADIUS,
    CHART_SLICE_LABEL_PREFIX,
    CHART_TICK_LABEL_PRECISION_FACTOR,
    CHART_Y_TICK_COUNT
} from '../../consts/Chart/chart.const'

import { intentIndicatorExpr, isChartRawColor, isIntent, tokenForegroundForIntent } from '../../utils/Commons/color.util'

/*********************************************************
 * resolveColor
 *
 * @description
 * Raw CSS values pass through untouched. Intent names go through the shared
 * helper, which knows that some live under `action--*` and others under
 * `feedback--*`. Any other string falls back to `currentColor`.
 ********************************************************/
const resolveColor = (raw: TIntent | string | undefined): string => {
    if (!raw) return CHART_COLOR_FALLBACK
    if (isChartRawColor(raw)) {
        return raw
    }
    if (isIntent(raw)) {
        return intentIndicatorExpr(raw)
    }
    return CHART_COLOR_FALLBACK
}

/*********************************************************
 * dashArray
 *
 * @description
 * Resolves a dash pattern to an SVG `stroke-dasharray` value.
 ********************************************************/
const dashArray = (dash: IChartPlotLine['dash']): string => {
    if (dash === 'dotted') return CHART_DASH_ARRAY_DOTTED
    if (dash === 'solid') return CHART_DASH_ARRAY_SOLID
    return CHART_DASH_ARRAY_DASHED
}

/*********************************************************
 * resolveCategoryX
 *
 * @description
 * Resolves a category, given as a label or an index, to its pixel position.
 ********************************************************/
const resolveCategoryX = (
    value: number | string,
    categories: Array<string>,
    plotX0: number,
    plotX1: number
): number => {
    const idx = typeof value === 'string'
        ? categories.indexOf(value)
        : value
    const slots = Math.max(1, categories.length)
    if (slots === 1) return (plotX0 + plotX1) / 2
    const clamped = Math.max(0, Math.min(slots - 1, idx))
    return plotX0 + (clamped / (slots - 1)) * (plotX1 - plotX0)
}

/**
 * Compute geometry for a single plot band. Returns an object with
 * SVG rect attributes and label positioning, or `null` when the
 * band falls entirely outside the plot.
 *
 * @example
 * ```ts
 * import { computePlotBandGeometry } from 'origam/composables'
 *
 * // scales come from the chart; here a linear mapping stands in for them.
 * const scales = { x: (_v: number | string, i = 0) => 40 + i * 50, y: (v: number) => 200 - v * 2 }
 * const band = { axis: 'y' as const, from: 20, to: 60, color: 'success', label: 'Target' }
 *
 * // Plot area: x 40..340, y 20..200. Returns null when the band is outside the plot.
 * const geo = computePlotBandGeometry(band, scales, ['Jan', 'Feb', 'Mar'], 40, 340, 20, 200)
 * ```
 */
export const computePlotBandGeometry = (
    band: IChartPlotBand,
    scales: IChartScales,
    categories: Array<string>,
    plotX0: number,
    plotX1: number,
    plotY0: number,
    plotY1: number
): {
    x: number
    y: number
    width: number
    height: number
    fill: string
    opacity: number
    label: string | undefined
    labelX: number
    labelY: number
    labelColor: string
} | null => {
    const axis = band.axis ?? 'y'
    const fill = resolveColor(band.color ?? INTENT.WARNING)
    const opacity = band.opacity ?? CHART_PLOT_BAND_DEFAULT_OPACITY
    const labelColor = band.labelColor === INTENT.ACCENT ? tokenForegroundForIntent(INTENT.ACCENT) : resolveColor(band.labelColor ?? undefined)

    if (axis === 'y') {
        const fromPx = scales.y(Number(band.from))
        const toPx = scales.y(Number(band.to))
        const top = Math.min(fromPx, toPx)
        const bot = Math.max(fromPx, toPx)
        const clampedTop = Math.max(plotY0, Math.min(plotY1, top))
        const clampedBot = Math.max(plotY0, Math.min(plotY1, bot))
        const h = clampedBot - clampedTop
        if (h <= 0) return null
        return {
            x: plotX0,
            y: clampedTop,
            width: plotX1 - plotX0,
            height: h,
            fill,
            opacity,
            label: band.label,
            labelX: (plotX0 + plotX1) / 2,
            labelY: clampedTop + h / 2,
            labelColor
        }
    }

    const fromPx = resolveCategoryX(band.from, categories, plotX0, plotX1)
    const toPx = resolveCategoryX(band.to, categories, plotX0, plotX1)
    const left = Math.min(fromPx, toPx)
    const right = Math.max(fromPx, toPx)
    const clampedLeft = Math.max(plotX0, Math.min(plotX1, left))
    const clampedRight = Math.max(plotX0, Math.min(plotX1, right))
    const w = clampedRight - clampedLeft
    if (w <= 0) return null
    return {
        x: clampedLeft,
        y: plotY0,
        width: w,
        height: plotY1 - plotY0,
        fill,
        opacity,
        label: band.label,
        labelX: clampedLeft + w / 2,
        labelY: (plotY0 + plotY1) / 2,
        labelColor
    }
}

/**
 * Compute geometry for a single plot line. Returns an object with
 * SVG line attributes and label positioning, or `null` when the
 * line falls outside the plot.
 *
 * @example
 * ```ts
 * import { computePlotLineGeometry } from 'origam/composables'
 *
 * const scales = { x: (_v: number | string, i = 0) => 40 + i * 50, y: (v: number) => 200 - v * 2 }
 * const line = { axis: 'y' as const, value: 50, color: 'danger', dash: 'dashed' as const, label: 'Limit' }
 *
 * // Returns the SVG line attributes plus the label position, or null when outside the plot.
 * const geo = computePlotLineGeometry(line, scales, ['Jan', 'Feb', 'Mar'], 40, 340, 20, 200)
 * ```
 */
export const computePlotLineGeometry = (
    line: IChartPlotLine,
    scales: IChartScales,
    categories: Array<string>,
    plotX0: number,
    plotX1: number,
    plotY0: number,
    plotY1: number
): {
    x1: number
    y1: number
    x2: number
    y2: number
    stroke: string
    strokeWidth: number
    strokeDasharray: string
    label: string | undefined
    labelX: number
    labelY: number
    labelAnchor: string
} | null => {
    const axis = line.axis ?? 'y'
    const stroke = resolveColor(line.color ?? INTENT.DANGER)
    const strokeWidth = line.width ?? CHART_PLOT_LINE_DEFAULT_WIDTH
    const strokeDasharray = dashArray(line.dash)

    if (axis === 'y') {
        const py = scales.y(Number(line.value))
        if (py < plotY0 || py > plotY1) return null
        const isRight = (line.labelAlign ?? 'right') === 'right'
        return {
            x1: plotX0,
            y1: py,
            x2: plotX1,
            y2: py,
            stroke,
            strokeWidth,
            strokeDasharray,
            label: line.label,
            labelX: isRight ? plotX1 : plotX0,
            labelY: py - CHART_PLOT_LINE_LABEL_OFFSET,
            labelAnchor: isRight ? 'end' : 'start'
        }
    }

    const px = resolveCategoryX(line.value, categories, plotX0, plotX1)
    if (px < plotX0 || px > plotX1) return null
    return {
        x1: px,
        y1: plotY0,
        x2: px,
        y2: plotY1,
        stroke,
        strokeWidth,
        strokeDasharray,
        label: line.label,
        labelX: px + CHART_PLOT_LINE_LABEL_OFFSET,
        labelY: plotY0 + CHART_PLOT_LINE_LABEL_TOP_OFFSET,
        labelAnchor: 'start'
    }
}

/*********************************************************
 * arrowheadPoints
 *
 * @description
 * The `points` of a filled triangle at `(hx, hy)`, pointing away from `(tx,
 * ty)`.
 ********************************************************/
const arrowheadPoints = (tx: number, ty: number, hx: number, hy: number, size: number): string => {
    const angle = Math.atan2(hy - ty, hx - tx)
    const spread = CHART_ANNOTATION_ARROWHEAD_SPREAD
    const left = angle + Math.PI - spread
    const right = angle + Math.PI + spread
    const lx = hx + size * Math.cos(left)
    const ly = hy + size * Math.sin(left)
    const rx = hx + size * Math.cos(right)
    const ry = hy + size * Math.sin(right)
    const p = CHART_ANNOTATION_ARROWHEAD_PRECISION
    return `${hx.toFixed(p)},${hy.toFixed(p)} ${lx.toFixed(p)},${ly.toFixed(p)} ${rx.toFixed(p)},${ry.toFixed(p)}`
}

/**
 * Project a single `IChartAnnotation` into pixel space using the
 * chart's X/Y scales and the current category list.
 *
 * Returns `null` when required coordinates cannot be resolved
 * (e.g. a category string that doesn't exist in the list).
 *
 * @example
 * ```ts
 * import { computeAnnotationGeometry } from 'origam/composables'
 *
 * const scales = { x: (_v: number | string, i = 0) => 40 + i * 50, y: (v: number) => 200 - v * 2 }
 * const annotation = { kind: 'circle' as const, x: 'Feb', y: 40, color: 'warning' }
 *
 * // Returns null when the annotation cannot be placed on the chart.
 * const geo = computeAnnotationGeometry(annotation, scales, ['Jan', 'Feb', 'Mar'], 3)
 * ```
 */
export const computeAnnotationGeometry = (
    anno: IChartAnnotation,
    scales: IChartScales,
    categories: Array<string>,
    categoryCount: number
): IChartAnnotationGeo | null => {
    const stroke = resolveColor(anno.color ?? INTENT.PRIMARY)
    const strokeWidth = anno.width ?? CHART_ANNOTATION_DEFAULT_WIDTH
    const dx = anno.dx ?? 0
    const dy = anno.dy ?? CHART_ANNOTATION_DEFAULT_DY
    const radius = anno.radius ?? CHART_ANNOTATION_DEFAULT_RADIUS

    const ax = scales.x(anno.x, typeof anno.x === 'number' ? anno.x : categories.indexOf(anno.x), categoryCount)
    const ay = scales.y(anno.y)

    const bxRaw = anno.x2 !== undefined ? anno.x2 : anno.x
    const byRaw = anno.y2 !== undefined ? anno.y2 : anno.y
    const bx = scales.x(bxRaw, typeof bxRaw === 'number' ? bxRaw : categories.indexOf(bxRaw), categoryCount)
    const by = scales.y(byRaw)

    if (!Number.isFinite(ax) || !Number.isFinite(ay)) return null

    const base: IChartAnnotationGeo = {
        kind: anno.kind,
        stroke,
        strokeWidth,
        ax,
        ay,
        bx: Number.isFinite(bx) ? bx : ax,
        by: Number.isFinite(by) ? by : ay,
        dx,
        dy,
        radius,
        text: anno.text
    }

    if (anno.kind === 'arrow') {
        const size = Math.max(
            CHART_ANNOTATION_ARROWHEAD_MIN_SIZE,
            strokeWidth * CHART_ANNOTATION_ARROWHEAD_WIDTH_FACTOR
        )
        return {
            ...base,
            arrowPoints: arrowheadPoints(ax, ay, base.bx, base.by, size)
        }
    }

    if (anno.kind === 'label') {
        const text = anno.text ?? ''
        const charWidth = CHART_ANNOTATION_LABEL_CHAR_WIDTH
        const padding = CHART_ANNOTATION_LABEL_PADDING
        const boxW = Math.max(
            CHART_ANNOTATION_LABEL_MIN_WIDTH,
            text.length * charWidth + padding * 2
        )
        const boxH = CHART_ANNOTATION_LABEL_HEIGHT
        const calloutX = ax + dx - boxW / 2
        const calloutY = ay + dy - boxH
        return {
            ...base,
            callout: { x: calloutX, y: calloutY, width: boxW, height: boxH },
            leaderEnd: { x: ax + dx, y: calloutY + boxH }
        }
    }

    return base
}

/*********************************************************
 * toPoints
 *
 * @description
 * Normalises the data of a series into `[x, y]` pairs. `x` is the numeric
 * value (object form) or the data index (number form). Category strings are
 * mapped to their index later, by the X scale.
 ********************************************************/
const toPoints = (series: IChartSeries): Array<IChartNormalisedPoint> => {
    if (!series.data?.length) return []
    return series.data.map((entry, i) => {
        if (typeof entry === 'number') {
            return { x: i, y: entry, dataIndex: i }
        }
        return { x: entry.x, y: entry.y, z: entry.z, dataIndex: i }
    })
}

/*********************************************************
 * computeYRange
 *
 * @description
 * Min and max across the visible series. Stacked charts sum the values of each
 * index instead of taking the maximum per series, otherwise the top of the
 * stack leaves the plot.
 *
 * @description
 * In `percent` stacking the range is fixed at 0 to 100, and the `yMin` and
 * `yMax` overrides are ignored on purpose.
 ********************************************************/
const computeYRange = (
    series: Array<IChartSeries>,
    stacked: boolean,
    stacking: TChartStacking,
    yMinOverride?: number,
    yMaxOverride?: number
): IChartYRange => {
    const visible = series.filter((s) => s.visible !== false)
    if (!visible.length) return { min: 0, max: 1 }

    if (stacked && stacking === CHART_STACKING.PERCENT) {
        return { min: CHART_PERCENT_MIN, max: CHART_PERCENT_MAX }
    }

    return stacked
        ? stackedYRange(visible, yMinOverride, yMaxOverride)
        : plainYRange(visible, yMinOverride, yMaxOverride)
}

/*********************************************************
 * entryValue
 *
 * @description
 * The Y of one data entry: a bare number, or the `y` of the object form.
 ********************************************************/
const entryValue = (entry: number | { y: number } | undefined): number =>
    typeof entry === 'number' ? entry : entry?.y ?? 0

/*********************************************************
 * stackedYRange
 *
 * @description
 * Positive and negative values accumulate separately per data index, and the
 * range spans the tallest stack on each side.
 ********************************************************/
const stackedYRange = (
    visible: Array<IChartSeries>,
    yMinOverride?: number,
    yMaxOverride?: number
): IChartYRange => {
    const maxLength = Math.max(...visible.map((s) => s.data.length))
    let stackMax = 0
    let stackMin = 0
    for (let i = 0; i < maxLength; i++) {
        let positive = 0
        let negative = 0
        for (const s of visible) {
            const y = entryValue(s.data[i])
            if (y >= 0) positive += y
            else negative += y
        }
        stackMax = Math.max(stackMax, positive)
        stackMin = Math.min(stackMin, negative)
    }
    return {
        min: yMinOverride ?? stackMin,
        max: yMaxOverride ?? stackMax
    }
}

/*********************************************************
 * dataYExtent
 *
 * @description
 * Min and max of every raw Y value of the given series.
 ********************************************************/
const dataYExtent = (visible: Array<IChartSeries>): IChartYRange => {
    let min = Number.POSITIVE_INFINITY
    let max = Number.NEGATIVE_INFINITY
    for (const s of visible) {
        for (const entry of s.data) {
            const y = typeof entry === 'number' ? entry : entry.y
            if (y < min) min = y
            if (y > max) max = y
        }
    }
    return { min, max }
}

/*********************************************************
 * plainYRange
 *
 * @description
 * Range of a chart that is not stacked. It starts at 0 at the bottom, and is
 * padded when degenerate so the line does not sit on the axis.
 ********************************************************/
const plainYRange = (
    visible: Array<IChartSeries>,
    yMinOverride?: number,
    yMaxOverride?: number
): IChartYRange => {
    let { min, max } = dataYExtent(visible)
    if (!Number.isFinite(min)) min = 0
    if (!Number.isFinite(max)) max = 1
    if (min === max) {
        max = min + 1
    }
    return {
        min: yMinOverride ?? Math.min(0, min),
        max: yMaxOverride ?? max
    }
}

const indexVisibleSeries = (series: Array<IChartSeries>): Array<IChartIndexedSeries> =>
    series
        .map((s, i) => ({ s, i }))
        .filter(({ s }) => s.visible !== false)

const maxDataLength = (visible: Array<IChartIndexedSeries>): number =>
    Math.max(...visible.map(({ s }) => s.data.length), 0)

/*********************************************************
 * positiveColumnTotal
 *
 * @description
 * Sum of the strictly positive values of one data index.
 ********************************************************/
const positiveColumnTotal = (visible: Array<IChartIndexedSeries>, dataIdx: number): number => {
    let total = 0
    for (const { s } of visible) {
        const y = entryValue(s.data[dataIdx])
        if (y > 0) total += y
    }
    return total
}

const setSeriesSlot = (map: Map<number, Array<number>>, seriesIdx: number, dataIdx: number, value: number): void => {
    if (!map.has(seriesIdx)) map.set(seriesIdx, [])
    map.get(seriesIdx)![dataIdx] = value
}

/*********************************************************
 * fillPercentStackOffsets
 *
 * @description
 * Stack offsets in percentage points of the column total.
 ********************************************************/
const fillPercentStackOffsets = (
    offsets: Map<number, Array<number>>,
    visible: Array<IChartIndexedSeries>
): void => {
    const length = maxDataLength(visible)
    for (let dataIdx = 0; dataIdx < length; dataIdx++) {
        const safeTot = positiveColumnTotal(visible, dataIdx) || 1
        let runningPct = 0
        for (const { s, i } of visible) {
            const y = entryValue(s.data[dataIdx])
            setSeriesSlot(offsets, i, dataIdx, runningPct)
            if (y > 0) runningPct += (y / safeTot) * CHART_PERCENT_MAX
        }
    }
}

/*********************************************************
 * fillSignedStackOffsets
 *
 * @description
 * Stack offsets in raw units, with positive and negative stacks apart.
 ********************************************************/
const fillSignedStackOffsets = (
    offsets: Map<number, Array<number>>,
    visible: Array<IChartIndexedSeries>
): void => {
    const length = maxDataLength(visible)
    for (let dataIdx = 0; dataIdx < length; dataIdx++) {
        let runningPositive = 0
        let runningNegative = 0
        for (const { s, i } of visible) {
            const y = entryValue(s.data[dataIdx])
            setSeriesSlot(offsets, i, dataIdx, y >= 0 ? runningPositive : runningNegative)
            if (y >= 0) runningPositive += y
            else runningNegative += y
        }
    }
}

const isLineFamily = (kind: TChartType): boolean =>
    kind === CHART_TYPE.LINE
    || kind === CHART_TYPE.AREA
    || kind === CHART_TYPE.SPLINE
    || kind === CHART_TYPE.STEPPED_LINE

/*********************************************************
 * lineGeometry
 *
 * @description
 * The stroke and the matching area mode per topology. `spline` is monotone
 * unless the consumer picks another smoothing; `stepped-line` takes none.
 ********************************************************/
const lineGeometry = (kind: TChartType, smoothing: TChartSmoothing, pts: Array<TPathPoint>): IChartLineGeometry => {
    if (kind === CHART_TYPE.STEPPED_LINE) return { dLine: steppedPath(pts), areaMode: 'stepped' }

    const effectiveSmoothing: TChartSmoothing =
        kind === CHART_TYPE.SPLINE && smoothing === CHART_SMOOTHING.NONE
            ? CHART_SMOOTHING.MONOTONE
            : smoothing

    if (effectiveSmoothing === CHART_SMOOTHING.MONOTONE) return { dLine: monotonePath(pts), areaMode: 'monotone' }
    if (effectiveSmoothing === CHART_SMOOTHING.CURVE) return { dLine: smoothPath(pts), areaMode: true }
    return { dLine: linePath(pts), areaMode: false }
}

/*********************************************************
 * pushLinePaths
 *
 * @description
 * Line, area, spline and stepped line: a stroke, an optional fill and the
 * point markers.
 ********************************************************/
const pushLinePaths = (out: Array<IChartPath>, frame: IChartLinePathFrame): void => {
    const { series, seriesIdx, color, kind, pts, smoothing, baseline } = frame
    const { dLine, areaMode } = lineGeometry(kind, smoothing, pts)

    /*********************************************************
     * Stroke length
     *
     * @description
     * ⛔ The reveal animation runs on `stroke-dasharray: length`, so a length
     * that is too short cuts the end of the stroke. `stepped-line` uses the
     * Manhattan length, because its path has horizontal and vertical legs.
     ********************************************************/
    const length = kind === CHART_TYPE.STEPPED_LINE
        ? steppedPathLength(pts)
        : computePathLength(pts)

    if (kind === CHART_TYPE.AREA) {
        out.push({
            seriesIndex: seriesIdx,
            kind: 'path',
            d: areaPath(pts, baseline, areaMode),
            color,
            series,
            pathLength: length,
            variant: 'fill'
        })
    }

    out.push({
        seriesIndex: seriesIdx,
        kind: 'path',
        d: dLine,
        color,
        series,
        pathLength: length,
        variant: kind === CHART_TYPE.AREA ? 'stroke' : undefined
    })

    /*********************************************************
     * Points
     *
     * @description
     * One descriptor per data point, for the markers and the hover zones.
     ********************************************************/
    for (let dataIdx = 0; dataIdx < pts.length; dataIdx++) {
        out.push({
            seriesIndex: seriesIdx,
            kind: 'circle',
            circle: {
                cx: pts[dataIdx][0],
                cy: pts[dataIdx][1],
                r: CHART_POINT_MARKER_RADIUS
            },
            color,
            series,
            dataIndex: dataIdx
        })
    }
}

/*********************************************************
 * projectToPlotX
 *
 * @description
 * Linear projection of a value onto the plot's X span, clamped to the plot.
 ********************************************************/
const projectToPlotX = (v: number, min: number, span: number, x0: number, x1: number): number => {
    const ratio = (v - min) / span
    const px = x0 + ratio * (x1 - x0)
    if (px < x0) return x0
    if (px > x1) return x1
    return px
}

/*********************************************************
 * barThickness
 *
 * @description
 * Thickness of one bar inside its slot, shared by the series of a group unless
 * stacked.
 ********************************************************/
const barThickness = (frame: IChartBarPathFrame, slotPx: number): number =>
    frame.stacked
        ? slotPx * CHART_BAR_SLOT_FILL_RATIO
        : (slotPx * CHART_BAR_SLOT_FILL_RATIO) / Math.max(1, frame.visibleCount)

/*********************************************************
 * barBandStart
 *
 * @description
 * Start of the bar along the categorical axis, given the centre of its slot.
 ********************************************************/
const barBandStart = (frame: IChartBarPathFrame, slotCenter: number, slotPx: number, thickness: number): number =>
    frame.stacked
        ? slotCenter - thickness / 2
        : slotCenter - (slotPx * CHART_BAR_SLOT_FILL_RATIO) / 2 + frame.visibleIdxInGroup * thickness

/*********************************************************
 * columnRect
 *
 * @description
 * ⛔ Columns use a band scale, centred in their slot, and not the edge-to-edge
 * mapping of `scales.x`. The first column would otherwise be centred on the Y
 * axis and half of it would overflow to the left.
 ********************************************************/
const columnRect = (frame: IChartBarPathFrame, dataIdx: number, slotPx: number, renderY: number, offset: number) => {
    const centerX = frame.plot.x0 + (dataIdx + 0.5) * slotPx
    const barWidth = barThickness(frame, slotPx)
    const top = frame.yFn(renderY + offset)
    const base = frame.yFn(offset)
    return {
        x: barBandStart(frame, centerX, slotPx, barWidth),
        y: Math.min(top, base),
        width: barWidth,
        height: Math.abs(base - top)
    }
}

/*********************************************************
 * horizontalBarRect
 *
 * @description
 * Categories run along Y and values along X, with the same centring as a
 * column.
 ********************************************************/
const horizontalBarRect = (
    frame: IChartBarPathFrame,
    dataIdx: number,
    slotPx: number,
    renderY: number,
    offset: number,
    horizSpan: number
) => {
    const { x0, x1, y0, y1 } = frame.plot
    const slots = Math.max(1, frame.groupCount)
    const slotCenterY = slots === 1
        ? (y0 + y1) / 2
        : y0 + (dataIdx + 0.5) * slotPx
    const barHeight = barThickness(frame, slotPx)
    const rightPx = projectToPlotX(renderY + offset, frame.yRange.min, horizSpan, x0, x1)
    const basePx = projectToPlotX(offset, frame.yRange.min, horizSpan, x0, x1)
    return {
        x: Math.min(rightPx, basePx),
        y: barBandStart(frame, slotCenterY, slotPx, barHeight),
        width: Math.abs(rightPx - basePx),
        height: barHeight
    }
}

/*********************************************************
 * pushBarPaths
 *
 * @description
 * Bar and column: one rectangle per data point.
 ********************************************************/
const pushBarPaths = (out: Array<IChartPath>, frame: IChartBarPathFrame): void => {
    const { plot, kind, groupCount, series, seriesIdx, color, normalised, stacked, isPercent } = frame
    const slotPx = kind === CHART_TYPE.COLUMN
        ? (plot.x1 - plot.x0) / Math.max(1, groupCount)
        : (plot.y1 - plot.y0) / Math.max(1, groupCount)
    /*********************************************************
     * Value span
     *
     * @description
     * `yRange` already includes the `yMin` and `yMax` overrides and the
     * stacking.
     ********************************************************/
    const horizSpan = Math.max(CHART_EPSILON, frame.yRange.max - frame.yRange.min)

    for (let dataIdx = 0; dataIdx < normalised.length; dataIdx++) {
        /*********************************************************
         * Percent mode
         *
         * @description
         * The stack offsets are stored in percent, so the raw value is
         * converted to its share of the column too.
         ********************************************************/
        const renderY = isPercent
            ? (frame.percentShares?.[dataIdx] ?? 0)
            : normalised[dataIdx].y
        const offset = stacked ? frame.stackOffsets[dataIdx] ?? 0 : 0

        out.push({
            seriesIndex: seriesIdx,
            kind: 'rect',
            rect: kind === CHART_TYPE.COLUMN
                ? columnRect(frame, dataIdx, slotPx, renderY, offset)
                : horizontalBarRect(frame, dataIdx, slotPx, renderY, offset, horizSpan),
            color,
            series,
            dataIndex: dataIdx
        })
    }
}

type TScatterEntry = IChartSeries['data'][number]

const scatterX = (entry: TScatterEntry): number => {
    const xv = typeof entry === 'number' ? entry : entry.x
    return typeof xv === 'number' ? xv : 0
}

const scatterZ = (entry: TScatterEntry): number | undefined =>
    typeof entry !== 'number' && typeof entry.z === 'number' && Number.isFinite(entry.z) ? entry.z : undefined

/*********************************************************
 * boundsOf
 *
 * @description
 * Min and max where a `NaN` never replaces the running bound.
 ********************************************************/
const boundsOf = (values: Array<number>) => {
    let min = Infinity
    let max = -Infinity
    for (const v of values) {
        if (v < min) min = v
        if (v > max) max = v
    }
    return { min, max }
}

/*********************************************************
 * scatterExtent
 *
 * @description
 * X and Z extents across every scatter series, which share the axes.
 ********************************************************/
const scatterExtent = (scatterSeries: Array<IChartSeries>) => {
    const entries: Array<TScatterEntry> = scatterSeries.flatMap(sp => [ ...sp.data ])
    const { min: xMin, max: xMax } = boundsOf(entries.map(scatterX))
    const zs = entries.map(scatterZ).filter((z): z is number => z !== undefined)
    const { min: zMin, max: zMax } = boundsOf(zs)
    return { xMin, xMax, zMin, zMax, hasZ: zs.length > 0 }
}

/*********************************************************
 * pushScatterPaths
 *
 * @description
 * ⛔ The X scale is computed from the data of every visible scatter series.
 * `scales.x` reads a number as an index into the slots, while a scatter X can
 * exceed the number of points.
 *
 * @description
 * A point that carries `z` gets a radius scaled on the global Z range. Without
 * any `z` in the chart, every dot keeps the fixed radius.
 ********************************************************/
const pushScatterPaths = (out: Array<IChartPath>, frame: IChartScatterPathFrame): void => {
    const { plot, series, seriesIdx, color, normalised, yFn } = frame
    const { xMin, xMax, zMin, zMax, hasZ } = scatterExtent(frame.scatterSeries)
    const xSpan = Math.max(CHART_EPSILON, xMax - xMin)
    const zSpan = Math.max(CHART_EPSILON, zMax - zMin)
    const radiusFor = (z: number | undefined): number => {
        if (!hasZ || typeof z !== 'number' || !Number.isFinite(z)) return CHART_SCATTER_DEFAULT_RADIUS
        const ratio = zSpan === 0 ? 0.5 : (z - zMin) / zSpan
        return CHART_SCATTER_MIN_RADIUS + ratio * (CHART_SCATTER_MAX_RADIUS - CHART_SCATTER_MIN_RADIUS)
    }

    for (let dataIdx = 0; dataIdx < normalised.length; dataIdx++) {
        const p = normalised[dataIdx]
        const cxRaw = typeof p.x === 'number' ? p.x : Number(p.x)
        out.push({
            seriesIndex: seriesIdx,
            kind: 'circle',
            circle: {
                cx: projectToPlotX(Number.isFinite(cxRaw) ? cxRaw : 0, xMin, xSpan, plot.x0, plot.x1),
                cy: yFn(p.y),
                r: radiusFor(p.z)
            },
            color,
            series,
            dataIndex: dataIdx
        })
    }
}

/*********************************************************
 * pushRadarPaths
 *
 * @description
 * One polygon, plus one marker per axis.
 ********************************************************/
const pushRadarPaths = (out: Array<IChartPath>, frame: IChartRadarPathFrame): void => {
    const { plot, axes, series, seriesIdx, color, normalised, yRange } = frame
    if (!axes) return
    const radius = Math.max(
        CHART_RADAR_MIN_RADIUS,
        Math.min(plot.x1 - plot.x0, plot.y1 - plot.y0) / 2 - CHART_RADAR_RADIUS_INSET
    )
    const pts: Array<TPathPoint> = normalised.map((p, i) => {
        const yRangeSize = Math.max(CHART_EPSILON, yRange.max - yRange.min)
        const ratio = (p.y - yRange.min) / yRangeSize
        const angle = (i / axes) * Math.PI * 2
        return polarToCartesian(plot.cx, plot.cy, radius * ratio, angle)
    })
    out.push({
        seriesIndex: seriesIdx,
        kind: 'polygon',
        d: polygonPath(pts),
        color,
        series
    })
    for (let i = 0; i < pts.length; i++) {
        out.push({
            seriesIndex: seriesIdx,
            kind: 'circle',
            circle: { cx: pts[i][0], cy: pts[i][1], r: CHART_RADAR_MARKER_RADIUS },
            color,
            series,
            dataIndex: i
        })
    }
}

/*********************************************************
 * pieSliceLabel
 *
 * @description
 * The category, else the `x` of the point, else "Slice N".
 ********************************************************/
const pieSliceLabel = (cats: Array<string>, i: number, entry: number | { x: number | string, y: number } | undefined): string => {
    if (cats[i] != null) return String(cats[i])
    if (entry != null && typeof entry === 'object') return String(entry.x)
    return `${ CHART_SLICE_LABEL_PREFIX } ${ i + 1 }`
}

/*********************************************************
 * pieSliceColor
 *
 * @description
 * Categories keep the same colour across rings, so a slice can be recognised
 * at every depth.
 ********************************************************/
const pieSliceColor = (scheme: Array<TIntent | TAnyString>, dataIdx: number, series: IChartSeries): string => {
    if (series.color) return resolveColor(series.color)
    return resolveColor(scheme[dataIdx % scheme.length])
}

/*********************************************************
 * pieRingSlices
 *
 * @description
 * The slices of one ring that can be drawn: finite, strictly positive values.
 *
 * @description
 * Slices hidden by label are skipped only with a single ring, where the legend
 * names slices. With several rings it names whole rings, through
 * `series.visible`.
 ********************************************************/
const pieRingSlices = (
    data: Array<number | { x: number | string, y: number }>,
    isSingleRing: boolean,
    hidden: Set<string>,
    cats: Array<string>
): Array<{ v: number, i: number }> => {
    const slices: Array<{ v: number, i: number }> = []
    for (let i = 0; i < data.length; i++) {
        const entry = data[i]
        if (isSingleRing && hidden.has(pieSliceLabel(cats, i, entry))) continue
        const v = entryValue(entry)
        if (Number.isFinite(v) && v > 0) slices.push({ v, i })
    }
    return slices
}

/*********************************************************
 * buildPiePaths
 *
 * @description
 * With one series, a classic pie or donut: one slice per data point, coloured
 * by category so the legend can name each slice.
 *
 * @description
 * With several series, concentric rings: the first series is the innermost
 * band and the last one the outermost. Each ring's sweep is proportional to
 * its own total, and a category keeps its colour across rings.
 *
 * @description
 * A donut keeps its central hole (`outerR * donutHoleSize`), and what remains
 * is split into equal bands.
 ********************************************************/
const buildPiePaths = (frame: IChartPieFrame): Array<IChartPath> => {
    const out: Array<IChartPath> = []
    const { plot, series, scheme, hidden } = frame
    const outerR = Math.max(
        CHART_PIE_MIN_RADIUS,
        Math.min(plot.x1 - plot.x0, plot.y1 - plot.y0) / 2 - CHART_PIE_RADIUS_INSET
    )
    const baseInner = frame.isDonut ? outerR * frame.donutHoleSize : 0
    const visibleSeries = frame.pieSeriesList.filter((s) => s.visible !== false)

    if (visibleSeries.length === 0) return out

    const bandThickness = (outerR - baseInner) / visibleSeries.length
    const isSingleRing = visibleSeries.length === 1

    for (let ringIdx = 0; ringIdx < visibleSeries.length; ringIdx++) {
        const s = visibleSeries[ringIdx]
        const ringInner = baseInner + bandThickness * ringIdx
        const ringOuter = baseInner + bandThickness * (ringIdx + 1)
        const slices = pieRingSlices(
            s.data as Array<number | { x: number | string, y: number }>,
            isSingleRing,
            hidden,
            frame.categories
        )
        const ringTotal = slices.reduce((acc, { v }) => acc + v, 0)
        if (ringTotal === 0) continue

        let angle = 0
        for (const { v, i } of slices) {
            const endAngle = angle + (v / ringTotal) * Math.PI * 2
            out.push({
                seriesIndex: series.indexOf(s),
                kind: 'path',
                d: arcPath(plot.cx, plot.cy, ringOuter, ringInner, angle, endAngle),
                color: pieSliceColor(scheme, i, s),
                series: s,
                dataIndex: i
            })
            angle = endAngle
        }
    }
    return out
}

/*********************************************************
 * niceStep
 *
 * @description
 * Rounds a range so that ticks land on whole, decimal or power-of-ten steps.
 * Same idea as the "nice" scales of D3.
 ********************************************************/
const niceStep = (range: number, count: number): number => {
    if (range <= 0 || count <= 0) return 1
    const rough = range / count
    const pow10 = Math.pow(10, Math.floor(Math.log10(rough)))
    const norm = rough / pow10
    const rung = CHART_NICE_STEP_LADDER.find(({ below }) => norm < below)
        ?? CHART_NICE_STEP_LADDER[CHART_NICE_STEP_LADDER.length - 1]
    return rung.step * pow10
}

/**
 * Stateless SVG chart engine for `<OrigamChart>`: produces the viewBox, the pixel-mapping
 * scales, the gridline ticks, the per-series path, rect and circle descriptors, the resolved
 * legend entries and the shared hover state. Every input is a thunk, so it can be driven from
 * props or a store without re-instantiation.
 *
 * Stateless chart engine. Produces every render-time descriptor
 * `<OrigamChart>` needs:
 *
 * - `viewBox` — pre-formatted SVG attribute string.
 * - `scales.x|y` — pure pixel-mapping functions.
 * - `paths` — array of `<path>`/`<rect>`/`<circle>` descriptors,
 *   one entry per series for line/area/radar/pie/donut, one entry
 *   per data point for bar/column/scatter.
 * - `ticks` — gridline + axis-label positions.
 * - `legend` — pre-resolved legend entries.
 * - `hover`, `onPointHover` — interactive state shared between
 *   the data points and the tooltip teleport.
 *
 * Every getter is a `() => …` thunk so the composable can be driven
 * from props *or* a Pinia store without re-instantiation.
 *
 * @example
 * ```ts
 * import { useChart } from 'origam/composables'
 *
 * const chart = useChart({
 *     type: () => 'pie',
 *     series: () => [{ name: 'Share', data: [40, 35, 25] }],
 *     categories: () => ['A', 'B', 'C'],
 *     stacked: () => false,
 *     donutHoleSize: () => 0,
 *     colorScheme: () => ['primary', 'success', 'warning'],
 *     smoothing: () => 'none',
 *     yMin: () => undefined,
 *     yMax: () => undefined,
 *     width: () => 320,
 *     height: () => 320,
 *     padding: () => ({ top: 8, right: 8, bottom: 8, left: 8 })
 * })
 * const { viewBox, paths, legend } = chart
 * ```
 *
 * @example Line chart driven from props
 * ```vue
 * <script setup lang="ts">
 * import { computed } from 'vue'
 * import { useChart } from 'origam/composables'
 * import type { IChartSeries } from 'origam/interfaces'
 *
 * const props = defineProps<{
 *   series: IChartSeries[]
 *   categories: string[]
 *   width: number
 *   height: number
 * }>()
 *
 * const { viewBox, scales, ticks, paths, legend, hover, onPointHover } = useChart({
 *   type: () => 'line',
 *   series: () => props.series,
 *   categories: () => props.categories,
 *   stacked: () => false,
 *   donutHoleSize: () => 0.6,
 *   colorScheme: () => [],
 *   smoothing: () => 'none',
 *   yMin: () => undefined,
 *   yMax: () => undefined,
 *   width: () => props.width,
 *   height: () => props.height,
 *   padding: () => ({ top: 20, right: 20, bottom: 40, left: 50 }),
 * })
 * </script>
 * ```
 */
export const useChart = (options: IUseChartOptions) => {
    const hover: Ref<IChartPoint | null> = ref(null)

    const padding = computed(() => options.padding())
    const width = computed(() => options.width())
    const height = computed(() => options.height())

    /*********************************************************
     * viewBox
     *
     * @description
     * The chart always paints into `0 0 W H`, so CSS can resize it without a
     * redraw.
     ********************************************************/
    const viewBox: ComputedRef<string> = computed(
        () => `0 0 ${width.value} ${height.value}`
    )

    /*********************************************************
     * plot
     *
     * @description
     * Pixel corners of the plotting area. The paddings leave room for the
     * labels.
     ********************************************************/
    const plot = computed(() => {
        const pad = padding.value
        return {
            x0: pad.left,
            y0: pad.top,
            x1: width.value - pad.right,
            y1: height.value - pad.bottom,
            cx: (pad.left + width.value - pad.right) / 2,
            cy: (pad.top + height.value - pad.bottom) / 2
        }
    })

    /*********************************************************
     * effectiveStacking
     *
     * @description
     * `percent` only applies when `stacked` is set too. The `stacking` option
     * may be absent, hence the default.
     ********************************************************/
    const effectiveStacking = computed<TChartStacking>(() =>
        options.stacking?.() ?? CHART_STACKING.NORMAL
    )

    const yRange = computed(() =>
        computeYRange(
            options.series().filter((s) => (s.yAxis ?? 0) === 0),
            options.stacked(),
            effectiveStacking.value,
            options.yMin(),
            options.yMax()
        )
    )

    /*********************************************************
     * secondaryYRange
     *
     * @description
     * Y range of the right-hand axis, over the series with `yAxis === 1`.
     * Falls back to 0 to 1 when there is none, or no `secondaryYAxis` option.
     ********************************************************/
    const secondaryYRange = computed((): { min: number, max: number } => {
        const secondary = options.secondaryYAxis?.()
        const axis1Series = options.series().filter((s) => (s.yAxis ?? 0) === 1 && s.visible !== false)
        if (!axis1Series.length && !secondary) return { min: 0, max: 1 }
        return computeYRange(
            axis1Series,
            false,
            CHART_STACKING.NORMAL,
            secondary?.min,
            secondary?.max
        )
    })

    const categories = computed(() => options.categories())

    /*********************************************************
     * scales
     *
     * @description
     * Pixel mappings, clamped to the plot: a value outside the data range
     * cannot escape the frame.
     ********************************************************/
    const scales: ComputedRef<IChartScales> = computed(() => {
        const { x0, x1, y0, y1 } = plot.value
        const { min, max } = yRange.value
        const cats = categories.value
        const yPxPerUnit = (y1 - y0) / Math.max(CHART_EPSILON, max - min)

        const x = (value: number | string, dataIndex?: number, categoryCount?: number): number => {
            /*********************************************************
             * Numeric x
             *
             * @description
             * Linear scale from 0 to `count - 1`.
             ********************************************************/
            if (typeof value === 'number' && !cats.length) {
                const count = categoryCount ?? Math.max(1, dataIndex ?? 0)
                if (count <= 1) return x0
                return x0 + (value / (count - 1)) * (x1 - x0)
            }
            /*********************************************************
             * Category x
             *
             * @description
             * Looked up by index.
             ********************************************************/
            const idx = typeof value === 'string'
                ? cats.indexOf(value)
                : dataIndex ?? 0
            const slots = Math.max(1, cats.length || (categoryCount ?? 1))
            if (slots === 1) return (x0 + x1) / 2
            return x0 + (idx / (slots - 1)) * (x1 - x0)
        }

        const y = (value: number): number => {
            const px = y1 - (value - min) * yPxPerUnit
            if (px < y0) return y0
            if (px > y1) return y1
            return px
        }

        return { x, y }
    })

    /*********************************************************
     * scaleY1
     *
     * @description
     * Pixel mapping of the right-hand axis: same signature as
     * `scales.value.y`, projected on `secondaryYRange`.
     ********************************************************/
    const scaleY1 = computed(() => {
        const { y0, y1 } = plot.value
        const { min, max } = secondaryYRange.value
        const yPxPerUnit = (y1 - y0) / Math.max(CHART_EPSILON, max - min)
        return (value: number): number => {
            const px = y1 - (value - min) * yPxPerUnit
            if (px < y0) return y0
            if (px > y1) return y1
            return px
        }
    })

    /*********************************************************
     * ticks
     *
     * @description
     * Gridlines and labels of both axes.
     *
     * @description
     * A horizontal bar chart swaps the roles: categories run along Y and
     * values along X. A single bar series is enough to flip the chart, so both
     * the chart type and the series overrides are checked.
     ********************************************************/
    const ticks: ComputedRef<{ x: Array<IChartTick>, y: Array<IChartTick> }> = computed(() => {
        const isPercentMode = options.stacked() && effectiveStacking.value === CHART_STACKING.PERCENT

        let niceMin: number
        let niceMax: number
        let step: number

        if (isPercentMode) {
            niceMin = CHART_PERCENT_MIN
            niceMax = CHART_PERCENT_MAX
            step = CHART_PERCENT_TICK_STEP
        } else {
            const { min, max } = yRange.value
            step = niceStep(max - min, CHART_Y_TICK_COUNT)
            niceMin = Math.floor(min / step) * step
            niceMax = Math.ceil(max / step) * step
        }

        const cats = categories.value
        const allSeries = options.series()
        const isBarMode = options.type() === CHART_TYPE.BAR || allSeries.some((s) => s.type === CHART_TYPE.BAR)

        /*********************************************************
         * Value ticks
         *
         * @description
         * Along X for horizontal bars, along Y otherwise.
         ********************************************************/
        const valueTicks: Array<IChartTick> = []
        for (let v = niceMin; v <= niceMax + CHART_EPSILON; v += step) {
            const label = isPercentMode
                ? `${Math.round(v)}%`
                : String(Math.round(v * CHART_TICK_LABEL_PRECISION_FACTOR) / CHART_TICK_LABEL_PRECISION_FACTOR)
            valueTicks.push({
                value: v,
                label,
                position: isBarMode
                    ? (() => {
                        const { x0, x1 } = plot.value
                        const range = Math.max(CHART_EPSILON, niceMax - niceMin)
                        const ratio = (v - niceMin) / range
                        return x0 + ratio * (x1 - x0)
                    })()
                    : scales.value.y(v)
            })
        }

        /*********************************************************
         * Category ticks
         *
         * @description
         * Along Y and centred in their slot for horizontal bars, along X
         * through `scales.x` otherwise.
         ********************************************************/
        const categoryTicks: Array<IChartTick> = cats.length
            ? cats.map((cat, i) => ({
                value: cat,
                label: cat,
                position: isBarMode
                    ? (() => {
                        const { y0, y1 } = plot.value
                        const slotPx = (y1 - y0) / Math.max(1, cats.length)
                        return y0 + (i + 0.5) * slotPx
                    })()
                    : scales.value.x(cat, i, cats.length)
            }))
            : []

        return isBarMode
            ? { x: valueTicks, y: categoryTicks }
            : { x: categoryTicks, y: valueTicks }
    })

    /*********************************************************
     * secondaryTicks
     *
     * @description
     * Filled when `secondaryYAxis` is set or a visible series has `yAxis ===
     * 1`. Horizontal bars are excluded: they flip the axes, so a second Y axis
     * has no meaning there.
     ********************************************************/
    const secondaryTicks: ComputedRef<Array<IChartTick>> = computed(() => {
        const secondary = options.secondaryYAxis?.()
        const axis1Series = options.series().filter((s) => (s.yAxis ?? 0) === 1 && s.visible !== false)
        const allSeries = options.series()
        const isBarMode = options.type() === CHART_TYPE.BAR || allSeries.some((s) => s.type === CHART_TYPE.BAR)

        if (isBarMode) return []
        if (!secondary && !axis1Series.length) return []

        const { min, max } = secondaryYRange.value
        const step = niceStep(max - min, CHART_Y_TICK_COUNT)
        const niceMin = Math.floor(min / step) * step
        const niceMax = Math.ceil(max / step) * step
        const out: Array<IChartTick> = []
        for (let v = niceMin; v <= niceMax + CHART_EPSILON; v += step) {
            out.push({
                value: v,
                label: String(Math.round(v * CHART_TICK_LABEL_PRECISION_FACTOR) / CHART_TICK_LABEL_PRECISION_FACTOR),
                position: scaleY1.value(v)
            })
        }
        return out
    })

    /*********************************************************
     * colorFor
     *
     * @description
     * The colour of the series, else the next one of the palette.
     ********************************************************/
    const colorFor = (series: IChartSeries, index: number): string => {
        if (series.color) return resolveColor(series.color)
        const scheme = options.colorScheme()
        const palette = scheme.length ? scheme : CHART_DEFAULT_PALETTE
        return resolveColor(palette[index % palette.length])
    }

    /*********************************************************
     * legend
     *
     * @description
     * A single pie or donut series gives one entry per slice, named after its
     * category and coloured like it. Anything else gives one entry per series.
     *
     * @description
     * The parent shell keeps the hidden entries by display name, in
     * `hiddenSeries`.
     ********************************************************/
    const legend: ComputedRef<Array<IChartLegendItem>> = computed(() => {
        const allSeries = options.series()
        const pieSeriesList = allSeries.filter((s) => effectiveType(s) === CHART_TYPE.PIE || effectiveType(s) === CHART_TYPE.DONUT)
        const cats = options.categories()
        const scheme = options.colorScheme().length ? options.colorScheme() : CHART_DEFAULT_PALETTE
        const hidden = options.hiddenLabels?.() ?? new Set<string>()

        /*********************************************************
         * Single pie or donut
         *
         * @description
         * Each slice is wrapped in a synthetic series that carries its label
         * as `name`, so the legend and the hidden set work the same way for
         * every chart.
         ********************************************************/
        if (pieSeriesList.length === 1 && pieSeriesList[0].data.length > 1) {
            const s = pieSeriesList[0]
            const data = s.data as Array<number | { x: number | string, y: number }>
            return data.map((entry, i) => {
                const label = cats[i] ?? (typeof entry === 'object' && entry !== null ? String(entry.x) : `${ CHART_SLICE_LABEL_PREFIX } ${ i + 1 }`)
                const labelStr = String(label)
                const sliceSeries: IChartSeries = {
                    ...s,
                    name: labelStr,
                    data: [entry] as unknown as IChartSeries['data'],
                    visible: !hidden.has(labelStr)
                }
                return {
                    series: sliceSeries,
                    index: i,
                    color: s.color ? resolveColor(s.color) : resolveColor(scheme[i % scheme.length]),
                    visible: !hidden.has(labelStr)
                }
            })
        }

        return allSeries.map((series, index) => ({
            series,
            index,
            color: colorFor(series, index),
            visible: series.visible !== false
        }))
    })

    /*********************************************************
     * slotCount
     *
     * @description
     * Number of categories, used for the width of a bar slot.
     ********************************************************/
    const slotCount = computed(() => {
        const cats = categories.value
        if (cats.length) return cats.length
        let max = 0
        for (const s of options.series()) {
            if (s.data.length > max) max = s.data.length
        }
        return Math.max(1, max)
    })

    /*********************************************************
     * effectiveType
     *
     * @description
     * The type of the series, else the type of the chart.
     ********************************************************/
    const effectiveType = (series: IChartSeries): TChartType =>
        series.type ?? options.type()

    /*********************************************************
     * stackOffsets
     *
     * @description
     * Offset per series and data index: the cumulated height of the visible
     * series below, in bar and column charts.
     *
     * @description
     * In `percent` mode, offsets and values are percentage points, so each
     * column fills the plot.
     ********************************************************/
    const stackOffsets = computed<Map<number, Array<number>>>(() => {
        const offsets = new Map<number, Array<number>>()
        if (!options.stacked()) return offsets

        const visible = indexVisibleSeries(options.series())

        if (effectiveStacking.value === CHART_STACKING.PERCENT) {
            fillPercentStackOffsets(offsets, visible)
        } else {
            fillSignedStackOffsets(offsets, visible)
        }
        return offsets
    })

    /*********************************************************
     * percentValues
     *
     * @description
     * Share of the column total, per series and data index. Filled only in
     * `percent` mode, for the tooltip.
     ********************************************************/
    const percentValues = computed<Map<number, Array<number>>>(() => {
        const pctMap = new Map<number, Array<number>>()
        if (!options.stacked() || effectiveStacking.value !== CHART_STACKING.PERCENT) return pctMap

        const visible = indexVisibleSeries(options.series())
        const length = maxDataLength(visible)
        for (let dataIdx = 0; dataIdx < length; dataIdx++) {
            const safeTot = positiveColumnTotal(visible, dataIdx) || 1
            for (const { s, i } of visible) {
                const y = entryValue(s.data[dataIdx])
                setSeriesSlot(pctMap, i, dataIdx, y > 0 ? (y / safeTot) * CHART_PERCENT_MAX : 0)
            }
        }
        return pctMap
    })

    /*********************************************************
     * pushSeriesPaths
     *
     * @description
     * Sends one series to the path generator of its type.
     ********************************************************/
    const pushSeriesPaths = (
        out: Array<IChartPath>,
        series: Array<IChartSeries>,
        seriesIdx: number,
        cats: Array<string>,
        smoothing: TChartSmoothing
    ): void => {
        const s = series[seriesIdx]
        if (s.visible === false) return

        const plotRect = plot.value
        const kind = effectiveType(s)
        const normalised = toPoints(s)

        /*********************************************************
         * Axis of the series
         *
         * @description
         * Series on axis 1 use the right-hand scale, the others the left one.
         ********************************************************/
        const onSecondaryAxis = (s.yAxis ?? 0) === 1
        const yFn = onSecondaryAxis ? scaleY1.value : scales.value.y
        const seriesRange = onSecondaryAxis ? secondaryYRange.value : yRange.value
        const frame: IChartSeriesPathFrame = {
            series: s,
            seriesIdx,
            color: colorFor(s, seriesIdx),
            kind,
            normalised,
            yFn
        }

        if (isLineFamily(kind)) {
            const linePathFrame: IChartLinePathFrame = {
                ...frame,
                pts: normalised.map((p) => [
                    scales.value.x(p.x, p.dataIndex, slotCount.value),
                    yFn(p.y)
                ]),
                smoothing,
                baseline: yFn(Math.max(0, seriesRange.min))
            }
            pushLinePaths(out, linePathFrame)
            return
        }

        if (kind === CHART_TYPE.BAR || kind === CHART_TYPE.COLUMN) {
            const stacked = options.stacked()
            const barFrame: IChartBarPathFrame = {
                ...frame,
                plot: plotRect,
                groupCount: slotCount.value,
                visibleCount: series.filter((other) => other.visible !== false).length,
                visibleIdxInGroup: series
                    .slice(0, seriesIdx)
                    .filter((other) => other.visible !== false).length,
                stacked,
                isPercent: stacked && effectiveStacking.value === CHART_STACKING.PERCENT,
                stackOffsets: stackOffsets.value.get(seriesIdx) ?? [],
                percentShares: percentValues.value.get(seriesIdx),
                yRange: yRange.value
            }
            pushBarPaths(out, barFrame)
            return
        }

        if (kind === CHART_TYPE.SCATTER) {
            const scatterFrame: IChartScatterPathFrame = {
                ...frame,
                plot: plotRect,
                scatterSeries: series.filter((other) => effectiveType(other) === CHART_TYPE.SCATTER && other.visible !== false)
            }
            pushScatterPaths(out, scatterFrame)
            return
        }

        if (kind === CHART_TYPE.RADAR) {
            const radarFrame: IChartRadarPathFrame = {
                ...frame,
                plot: plotRect,
                axes: Math.max(cats.length, normalised.length),
                yRange: yRange.value
            }
            pushRadarPaths(out, radarFrame)
        }
    }

    /*********************************************************
     * paths
     *
     * @description
     * The render descriptors: one per visible series, or one per data point
     * for the charts that draw a shape per value.
     ********************************************************/
    const paths: ComputedRef<Array<IChartPath>> = computed(() => {
        const series = options.series()
        const cats = categories.value
        const plotRect = plot.value
        const smoothing = options.smoothing()

        const pieSeriesList = series.filter((s) => effectiveType(s) === CHART_TYPE.PIE || effectiveType(s) === CHART_TYPE.DONUT)
        if (pieSeriesList.length > 0) {
            const isDonut = effectiveType(pieSeriesList[0]) === CHART_TYPE.DONUT
            return buildPiePaths({
                series,
                pieSeriesList,
                plot: plotRect,
                isDonut,
                donutHoleSize: isDonut ? options.donutHoleSize() : 0,
                scheme: options.colorScheme().length ? options.colorScheme() : CHART_DEFAULT_PALETTE,
                hidden: options.hiddenLabels?.() ?? new Set<string>(),
                categories: options.categories()
            })
        }

        const out: Array<IChartPath> = []
        for (let seriesIdx = 0; seriesIdx < series.length; seriesIdx++) {
            pushSeriesPaths(out, series, seriesIdx, cats, smoothing)
        }

        return out
    })

    /*********************************************************
     * onPointHover
     *
     * @description
     * Called by the components when a point gains hover or focus, and with
     * `null` on leave.
     ********************************************************/
    const onPointHover = (point: IChartPoint | null): void => {
        hover.value = point
    }

    return {
        viewBox,
        scales,
        ticks,
        secondaryTicks,
        paths,
        legend,
        hover,
        onPointHover,
        plot,
        yRange,
        secondaryYRange,
        slotCount,
        colorFor,
        effectiveType,
        effectiveStacking,
        percentValues
    }
}
