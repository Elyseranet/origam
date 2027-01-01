import type {
    IChartBaseProps,
    IChartBaseSlots
} from './chart-base.interface'
import type { IChartPoint } from './chart-point.interface'
import type { IChartSeries } from './chart-series.interface'

import type { TChartMapMode } from '../../types/Chart/chart-map.type'
import type { TIntent } from '../../types/Commons/intent.type'
import type { TAnyString } from '../../types/Commons/commons.type'

/**
 * A single choropleth data point keyed by ISO-3166-1 alpha-2 code.
 */
export interface IChartMapChoroplethDatum {
    /** ISO-3166-1 alpha-2 country code (e.g. `'FR'`, `'US'`). */
    code: string
    /** Numeric value used to drive the colour interpolation. */
    value: number
    /** Human-readable label. Defaults to `code` when omitted. */
    name?: string
}

/**
 * A single flight-route datum connecting two country centroids.
 */
export interface IChartMapRouteDatum {
    /** ISO-3166-1 alpha-2 code for the route origin. */
    from: string
    /** ISO-3166-1 alpha-2 code for the route destination. */
    to: string
    /** Optional flow weight — drives the stroke width via `Math.log(value + 1) * 1.5`. */
    value?: number
    /** Overrides `lineColor` for this route specifically. */
    color?: TIntent | TAnyString
}

/**
 * Internal country descriptor produced by the map geometry engine.
 * Holds the pre-resolved fill colour and ARIA metadata.
 */
export interface IChartMapCountry {
    /** ISO-3166-1 alpha-2 code. */
    code: string
    /** SVG `<path d="…">` string from `WORLD_MAP_PATHS`. */
    d: string
    /** Resolved CSS fill colour string. */
    fill: string
    /** Raw numeric value (undefined for countries not in the dataset). */
    value: number | undefined
    /** Display name (from datum or code fallback). */
    name: string
    /** Whether this country has data in the current series. */
    hasData: boolean
}

/**
 * Internal route descriptor produced by the map geometry engine.
 */
export interface IChartMapRoute {
    /** Zero-based index in the series data array. */
    index: number
    /** SVG quadratic Bezier path string: `M x1,y1 Q cx,cy x2,y2`. */
    d: string
    /** Resolved CSS stroke colour. */
    stroke: string
    /** Stroke width in SVG pixels. */
    strokeWidth: number
    /** Centroid [x, y] of the origin country. */
    fromPoint: [number, number]
    /** Centroid [x, y] of the destination country. */
    toPoint: [number, number]
    /** Origin country code. */
    from: string
    /** Destination country code. */
    to: string
    /** Optional flow value. */
    value: number | undefined
}

/**
 * Props for `<OrigamChartMap>`.
 *
 * Supports two rendering modes:
 *   - `'choropleth'` — country shapes coloured by a continuous value
 *     interpolated between two intent / CSS colour endpoints.
 *   - `'flight-routes'` — curved arcs between pairs of country centroids
 *     drawn over a neutral map backdrop.
 */
export interface IChartMapProps extends IChartBaseProps {
    /**
     * Rendering mode. Default `'choropleth'`.
     */
    mode?: TChartMapMode
    /**
     * Colour gradient endpoints for choropleth mode.
     * First colour = min value; second colour = max value.
     * Supports intent names and raw CSS strings.
     * Default `['info', 'danger']`, or the first two `colorScheme` entries when set.
     */
    colorRange?: [TIntent | string, TIntent | string]
    /**
     * Fill colour for countries that have no value in the dataset.
     * Supports intent names and raw CSS strings, resolved the same way as
     * `borderColor` / `lineColor` (#411 — was applied to `fill` verbatim,
     * an intent keyword is invalid CSS there and the browser dropped the
     * declaration, making dataless countries disappear under a theme).
     * Default stays the literal `'rgba(0,0,0,0.08)'` — no intent token
     * reproduces it: the literal is a semi-transparent SCRIM composited
     * over whatever `bgColor` the chart itself renders on top of (so it
     * self-adjusts to light/dark and to a custom `bgColor`), whereas an
     * intent resolves to a fixed OPAQUE colour unrelated to the chart's
     * own background. Swapping the default would trade an adaptive
     * behaviour for a fixed one, not just move a pixel.
     */
    defaultCountryFill?: TIntent | TAnyString
    /**
     * Stroke colour applied to all country path outlines.
     * Supports intent names and raw CSS strings, resolved the same way as
     * `lineColor` (#411 — was a hardcoded literal the theme could not reach).
     * Default `'neutral'`.
     */
    borderColor?: TIntent | TAnyString
    /**
     * Default stroke colour for flight-route arcs.
     * Overridden per route via `IChartMapRouteDatum.color`.
     * Default `'primary'`.
     */
    lineColor?: TIntent | TAnyString
    /**
     * Radius in SVG pixels of the endpoint circles on each route.
     * Default `4`.
     */
    nodeRadius?: number
    /**
     * Bezier control-point offset as a fraction of the chord length [0..1].
     * `0` = straight line; `0.3` = gentle arc (default); `0.5` = visible arc.
     */
    routeCurvature?: number
    /**
     * Y-axis value formatter used in tooltips and the choropleth legend.
     * When omitted, values are displayed as-is.
     */
    yAxisFormat?: (value: number) => string
}

/**
 * `<OrigamChartMap>` emits — `point-click` only, NOT the full base family.
 * Was `export type IChartMapEmits = IChartBaseEmits` until #545 — an alias
 * `buildInterfaceIndex()` never resolved, so the guard never even saw this
 * component. Once fixed, `legend-click` and `series-toggle` measured
 * genuinely dead: the map's series represent choropleth regions / flight
 * routes, not a discrete toggleable legend list (see `IChartMapSlots`'s
 * `Omit<IChartBaseSlots, 'legend-item'>` above) — there is no toggleable
 * entry for either event to report. `point-click` stays: countries / route
 * nodes ARE individually clickable/keyboard-activatable.
 */
export interface IChartMapEmits {
    /*********************************************************
     * point-click
     *
     * @description
     * A data point was clicked or activated from the keyboard.
     ********************************************************/
    (e: 'point-click', point: IChartPoint, originalEvent: MouseEvent | KeyboardEvent): void
}

/**
 * Slot signatures exposed by `<OrigamChartMap>`.
 *
 * Omits `legend-item` from the base family — the map's series
 * represent choropleth regions / flight routes, not a discrete
 * toggleable legend list, so the template never renders a
 * `<slot name="legend-item">` to forward it to.
 */
export interface IChartMapSlots extends Omit<IChartBaseSlots, 'legend-item'> {
    /**
     * Replace the default tooltip body.
     * Receives the hovered point, series, and category label.
     */
    tooltip?: (bindings: { point: IChartPoint, series: IChartSeries, category: string | number }) => any
    /** Render when `series` is empty or has no renderable data. */
    empty?: () => any
}
