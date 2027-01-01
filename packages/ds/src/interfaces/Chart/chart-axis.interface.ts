import type { IChartTick } from './chart.interface'

/**
 * Props for `<OrigamChartAxis>` — the cartesian-only axes + grid +
 * tick labels block. Extracted from the legacy `<OrigamChart>`
 * monolith so polar / radar / gauge families don't accidentally
 * inherit cartesian chrome (the historical "pie has axis lines"
 * bug).
 *
 * The component is a pure renderer: it expects pre-computed tick
 * arrays + plot corners from `useChart` and paints them. No data
 * coupling, no reactivity beyond its props.
 */
export interface IChartAxisProps {
    /**
     * Pixel coordinates of the plotting area's four corners.
     * Comes verbatim from `useChart().plot.value`.
     */
    plot: {
        x0: number
        y0: number
        x1: number
        y1: number
        cx: number
        cy: number
    }
    /** Tick descriptors for X + Y (primary left axis). Comes from `useChart().ticks.value`. */
    ticks: {
        x: Array<IChartTick>
        y: Array<IChartTick>
    }
    /**
     * Tick descriptors for the secondary right Y axis.
     * When provided, a second vertical axis is rendered on the
     * right edge of the plot area. Comes from
     * `useChart().secondaryTicks.value`.
     */
    secondaryYTicks?: Array<IChartTick>
    /**
     * Render the axis frame (left + bottom lines) + tick labels, and
     * the secondary right axis when `secondaryYTicks` is supplied.
     * Mirrors the legacy `showAxis` prop on `<OrigamChart>`.
     *
     * ⛔ It does NOT gate the grid: `<g v-if="showGrid">` is a sibling
     * root with an independent condition, so `showAxis: false` +
     * `showGrid: true` renders grid lines alone. Pinned by
     * `TU/components/Chart/chart-axis-grid-independence.spec.ts`.
     */
    showAxis?: boolean
    /**
     * Render horizontal grid lines under the plot. When `false`,
     * no grid is drawn (mirrors the legacy `showGrid` prop).
     * Independent of `showAxis` — see above.
     */
    showGrid?: boolean
    /**
     * Formatter applied to X-axis tick labels. Defaults to
     * `String(value)`.
     */
    xAxisFormat?: (value: string | number) => string
    /**
     * Formatter applied to Y-axis tick labels. Defaults to
     * `String(value)`.
     */
    yAxisFormat?: (value: number) => string
    /**
     * Formatter applied to the secondary (right) Y-axis tick labels.
     * Falls back to `yAxisFormat`, then `String(value)`.
     */
    secondaryYAxisFormat?: (value: number) => string
}

/*********************************************************
 * IChartAxisEmits
 *
 * @description
 * Emits fired by `<OrigamChartAxis>` — none. Pure SVG renderer driven
 * entirely by its `plot` / `ticks` props.
 ********************************************************/
export interface IChartAxisEmits {}

/*********************************************************
 * IChartAxisSlots
 *
 * @description
 * Slot signatures for `<OrigamChartAxis>` — none. The axis chrome
 * (grid lines, tick labels) is fully derived from props.
 ********************************************************/
export interface IChartAxisSlots {}

/**
 * Configuration object for the secondary (right-hand) Y axis.
 * Passed as the `secondaryYAxis` prop on `<OrigamChartCartesian>`.
 */
export interface IChartSecondaryYAxis {
    /** Force the minimum value of the secondary Y scale. Auto-computed when absent. */
    min?: number
    /** Force the maximum value of the secondary Y scale. Auto-computed when absent. */
    max?: number
    /** Formatter applied to the right-axis tick labels. */
    format?: (value: number) => string
    /** Optional axis title rendered alongside the right axis. */
    title?: string
}

/*********************************************************
 * IChartAxisLabelSlot
 *
 * @description
 * One X axis label with its index and whether it is shown or hidden to avoid overlap.
 ********************************************************/
export interface IChartAxisLabelSlot {
    /*********************************************************
     * tick
     *
     * @description
     * The tick to draw.
     ********************************************************/
    tick: IChartTick
    /*********************************************************
     * i
     *
     * @description
     * Index of the tick.
     ********************************************************/
    i: number
    /*********************************************************
     * shown
     *
     * @description
     * Whether the label is visible.
     ********************************************************/
    shown: boolean
}
