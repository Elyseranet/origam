import { INTENT } from '../../enums/Commons/intent.enum'

import type { TChartRovingAction } from '../../types/Chart/chart.type'
import type { TIntent } from '../../types/Commons/intent.type'

/**
 * How many Y-axis ticks `<OrigamChart>` draws by default. The
 * composable snaps the data range to a "nice" multiple of this —
 * five rows fits most narrow chart heights without crowding.
 */
export const CHART_Y_TICK_COUNT = 5

/*********************************************************
 * CHART_ANIMATION_DURATION_DEFAULT
 *
 * @description
 * Default value, in milliseconds, of the charts' `animationDuration`
 * prop.
 ********************************************************/
export const CHART_ANIMATION_DURATION_DEFAULT = 600

/**
 * Default buttons shown in the range-selector toolbar when the consumer
 * enables `rangeSelector.enabled` without providing a custom `buttons`
 * array. Labels match common time-series conventions; counts are supplied
 * as documentation — the component resolves the actual window size at
 * runtime from `dataLength`.
 */
export const CHART_RANGE_SELECTOR_DEFAULT_BUTTONS = [
    { label: '1w', count: 7 },
    { label: '1m', count: 30 },
    { label: '3m', count: 90 },
    { label: '6m', count: 180 },
    { label: '1y', count: 365 },
    { label: 'all', fraction: 1 }
] as const

/*********************************************************
 * CHART_DEFAULT_PALETTE
 *
 * @description
 * Default series colors, used in a loop when a series has no `color`
 * and no `colorScheme` is passed.
 ********************************************************/
export const CHART_DEFAULT_PALETTE: Array<TIntent> = [
    INTENT.PRIMARY,
    INTENT.SUCCESS,
    INTENT.WARNING,
    INTENT.DANGER,
    INTENT.INFO,
    INTENT.SECONDARY,
    INTENT.GHOST,
    INTENT.NEUTRAL
]

/*********************************************************
 * CHART_COLOR_FALLBACK
 *
 * @description
 * Color used when a chart color is empty or is neither a CSS color
 * nor an intent name. It follows the surrounding text color.
 ********************************************************/
export const CHART_COLOR_FALLBACK = 'currentColor'

/*********************************************************
 * CHART_EPSILON
 *
 * @description
 * Smallest divisor used when scaling data, so that a single-point or
 * flat series never produces `Infinity` or `NaN`.
 ********************************************************/
export const CHART_EPSILON = 1e-9

/*********************************************************
 * CHART_DASH_ARRAY_SOLID
 *
 * @description
 * `stroke-dasharray` of a solid plot line.
 ********************************************************/
export const CHART_DASH_ARRAY_SOLID = 'none'
/*********************************************************
 * CHART_DASH_ARRAY_DASHED
 *
 * @description
 * `stroke-dasharray` of a dashed plot line.
 ********************************************************/
export const CHART_DASH_ARRAY_DASHED = '6 4'
/*********************************************************
 * CHART_DASH_ARRAY_DOTTED
 *
 * @description
 * `stroke-dasharray` of a dotted plot line.
 ********************************************************/
export const CHART_DASH_ARRAY_DOTTED = '2 4'

/*********************************************************
 * CHART_PLOT_BAND_DEFAULT_OPACITY
 *
 * @description
 * Fill opacity of a plot band that sets none.
 ********************************************************/
export const CHART_PLOT_BAND_DEFAULT_OPACITY = 0.15

/*********************************************************
 * CHART_PLOT_LINE_DEFAULT_WIDTH
 *
 * @description
 * Stroke width of a plot line that sets none.
 ********************************************************/
export const CHART_PLOT_LINE_DEFAULT_WIDTH = 1.5
/*********************************************************
 * CHART_PLOT_LINE_LABEL_OFFSET
 *
 * @description
 * Gap, in SVG user units, between a plot line and its label.
 ********************************************************/
export const CHART_PLOT_LINE_LABEL_OFFSET = 4
/*********************************************************
 * CHART_PLOT_LINE_LABEL_TOP_OFFSET
 *
 * @description
 * Distance, in SVG user units, from the top of the plot to the label
 * of a vertical plot line.
 ********************************************************/
export const CHART_PLOT_LINE_LABEL_TOP_OFFSET = 12

/*********************************************************
 * CHART_ANNOTATION_DEFAULT_WIDTH
 *
 * @description
 * Stroke width of an annotation that sets none.
 ********************************************************/
export const CHART_ANNOTATION_DEFAULT_WIDTH = 1.5
/*********************************************************
 * CHART_ANNOTATION_DEFAULT_DY
 *
 * @description
 * Default vertical offset of an annotation's text from its anchor
 * point; negative places it above.
 ********************************************************/
export const CHART_ANNOTATION_DEFAULT_DY = -14
/*********************************************************
 * CHART_ANNOTATION_DEFAULT_RADIUS
 *
 * @description
 * Radius of a `circle` annotation that sets none.
 ********************************************************/
export const CHART_ANNOTATION_DEFAULT_RADIUS = 12

/*********************************************************
 * CHART_ANNOTATION_ARROWHEAD_MIN_SIZE
 *
 * @description
 * Smallest size of the head of an `arrow` annotation.
 ********************************************************/
export const CHART_ANNOTATION_ARROWHEAD_MIN_SIZE = 6
/*********************************************************
 * CHART_ANNOTATION_ARROWHEAD_WIDTH_FACTOR
 *
 * @description
 * Factor applied to the stroke width to size the head of an `arrow`
 * annotation.
 ********************************************************/
export const CHART_ANNOTATION_ARROWHEAD_WIDTH_FACTOR = 4
/*********************************************************
 * CHART_ANNOTATION_ARROWHEAD_SPREAD
 *
 * @description
 * Opening angle, in radians, of each side of an arrow annotation's
 * head relative to its shaft.
 ********************************************************/
export const CHART_ANNOTATION_ARROWHEAD_SPREAD = Math.PI / 5
/*********************************************************
 * CHART_ANNOTATION_ARROWHEAD_PRECISION
 *
 * @description
 * Number of decimals kept in the coordinates of an arrow
 * annotation's head.
 ********************************************************/
export const CHART_ANNOTATION_ARROWHEAD_PRECISION = 2

/*********************************************************
 * CHART_ANNOTATION_LABEL_CHAR_WIDTH
 *
 * @description
 * Average character width used to estimate the width of a `label`
 * annotation bubble.
 ********************************************************/
export const CHART_ANNOTATION_LABEL_CHAR_WIDTH = 7
/*********************************************************
 * CHART_ANNOTATION_LABEL_PADDING
 *
 * @description
 * Horizontal padding on each side of a `label` annotation bubble.
 ********************************************************/
export const CHART_ANNOTATION_LABEL_PADDING = 8
/*********************************************************
 * CHART_ANNOTATION_LABEL_MIN_WIDTH
 *
 * @description
 * Minimum width of a `label` annotation bubble.
 ********************************************************/
export const CHART_ANNOTATION_LABEL_MIN_WIDTH = 48
/*********************************************************
 * CHART_ANNOTATION_LABEL_HEIGHT
 *
 * @description
 * Height of a `label` annotation bubble.
 ********************************************************/
export const CHART_ANNOTATION_LABEL_HEIGHT = 24

/*********************************************************
 * CHART_PERCENT_MIN
 *
 * @description
 * Lower bound of the Y axis of a percent-stacked chart; `yMin` is
 * ignored in that mode.
 ********************************************************/
export const CHART_PERCENT_MIN = 0
/*********************************************************
 * CHART_PERCENT_MAX
 *
 * @description
 * Upper bound of the Y axis of a percent-stacked chart; `yMax` is
 * ignored in that mode.
 ********************************************************/
export const CHART_PERCENT_MAX = 100
/*********************************************************
 * CHART_PERCENT_TICK_STEP
 *
 * @description
 * Tick increment of the Y axis of a percent-stacked chart.
 ********************************************************/
export const CHART_PERCENT_TICK_STEP = 25

/*********************************************************
 * CHART_TICK_LABEL_PRECISION_FACTOR
 *
 * @description
 * Factor used to round numeric tick labels to three decimals.
 ********************************************************/
export const CHART_TICK_LABEL_PRECISION_FACTOR = 1000

/*********************************************************
 * CHART_NICE_STEP_LADDER
 *
 * @description
 * Steps used to round axis ticks to readable values (1, 2, 5 or 10
 * times a power of ten).
 ********************************************************/
export const CHART_NICE_STEP_LADDER = [
    { below: 1.5, step: 1 },
    { below: 3, step: 2 },
    { below: 7, step: 5 },
    { below: Number.POSITIVE_INFINITY, step: 10 }
] as const

/*********************************************************
 * CHART_BAR_SLOT_FILL_RATIO
 *
 * @description
 * Fraction of a category slot occupied by its bars; the rest is the
 * gap between categories.
 ********************************************************/
export const CHART_BAR_SLOT_FILL_RATIO = 0.7

/*********************************************************
 * CHART_POINT_MARKER_RADIUS
 *
 * @description
 * Radius of the point markers on line, area and spline series.
 ********************************************************/
export const CHART_POINT_MARKER_RADIUS = 4
/*********************************************************
 * CHART_RADAR_MARKER_RADIUS
 *
 * @description
 * Radius of the point markers on a radar chart.
 ********************************************************/
export const CHART_RADAR_MARKER_RADIUS = 3.5

/*********************************************************
 * CHART_PIE_MIN_RADIUS
 *
 * @description
 * Smallest outer radius of a pie or donut.
 ********************************************************/
export const CHART_PIE_MIN_RADIUS = 10
/*********************************************************
 * CHART_PIE_RADIUS_INSET
 *
 * @description
 * Space left between a pie or donut and the edge of the plot.
 ********************************************************/
export const CHART_PIE_RADIUS_INSET = 4
/*********************************************************
 * CHART_RADAR_MIN_RADIUS
 *
 * @description
 * Smallest radius of a radar chart.
 ********************************************************/
export const CHART_RADAR_MIN_RADIUS = 10
/*********************************************************
 * CHART_RADAR_RADIUS_INSET
 *
 * @description
 * Space left around a radar chart for its axis labels.
 ********************************************************/
export const CHART_RADAR_RADIUS_INSET = 8

/*********************************************************
 * CHART_SCATTER_DEFAULT_RADIUS
 *
 * @description
 * Radius of scatter points that have no `z` value.
 ********************************************************/
export const CHART_SCATTER_DEFAULT_RADIUS = 5
/*********************************************************
 * CHART_SCATTER_MIN_RADIUS
 *
 * @description
 * Smallest bubble radius when scatter points are sized by their `z`
 * value.
 ********************************************************/
export const CHART_SCATTER_MIN_RADIUS = 5
/*********************************************************
 * CHART_SCATTER_MAX_RADIUS
 *
 * @description
 * Largest bubble radius when scatter points are sized by their `z`
 * value.
 ********************************************************/
export const CHART_SCATTER_MAX_RADIUS = 36

/*********************************************************
 * CHART_SLICE_LABEL_PREFIX
 *
 * @description
 * Prefix of the fallback label of a pie or donut slice with no
 * category, followed by its 1-based index.
 ********************************************************/
export const CHART_SLICE_LABEL_PREFIX = 'Slice'

/*********************************************************
 * CHART_SVG_ROLE
 *
 * @description
 * ARIA role of the root `<svg>` of charts with focusable data
 * points: `group` keeps its accessible name and still announces the
 * points.
 ********************************************************/
export const CHART_SVG_ROLE = 'group'

/*********************************************************
 * CHART_POINT_ATTR
 *
 * @description
 * Data attribute carried by every focusable data point of a chart,
 * used for keyboard navigation.
 ********************************************************/
export const CHART_POINT_ATTR = 'data-chart-point'

/*********************************************************
 * CHART_POINT_SELECTOR
 *
 * @description
 * CSS selector matching the focusable data points of a chart.
 ********************************************************/
export const CHART_POINT_SELECTOR = `[${ CHART_POINT_ATTR }]`

/*********************************************************
 * CHART_SERIES_ATTR
 *
 * @description
 * Data attribute naming the series of a point; ArrowUp and ArrowDown
 * move between series. Without it they behave like ArrowLeft and
 * ArrowRight.
 ********************************************************/
export const CHART_SERIES_ATTR = 'data-chart-series'

/*********************************************************
 * CHART_ROVING_KEY_ACTIONS
 *
 * @description
 * Keyboard navigation of a chart: Left/Right move between points,
 * Up/Down between series, Home/End jump to the first or last point.
 ********************************************************/
export const CHART_ROVING_KEY_ACTIONS: Readonly<Record<string, TChartRovingAction>> = {
    ArrowRight: 'next',
    ArrowLeft: 'previous',
    ArrowDown: 'nextSeries',
    ArrowUp: 'previousSeries',
    Home: 'first',
    End: 'last'
}

/*********************************************************
 * CHART_AXIS_LABEL_CHAR_WIDTH
 *
 * @description
 * Estimated width of one X-axis label character, used to decide how
 * many labels to skip before the text is measured.
 ********************************************************/
export const CHART_AXIS_LABEL_CHAR_WIDTH = 8
/*********************************************************
 * CHART_AXIS_LABEL_MIN_GAP
 *
 * @description
 * Minimum space between two X-axis labels; labels are skipped to
 * keep it.
 ********************************************************/
export const CHART_AXIS_LABEL_MIN_GAP = 8

/*********************************************************
 * CHART_SIZE_FALLBACK
 *
 * @description
 * Drawing size of each chart until its container is measured, such
 * as during server rendering.
 ********************************************************/
export const CHART_SIZE_FALLBACK = {
    boxPlot: { width: 600, height: 400 },
    bullet: { width: 600, height: 400 },
    candlestick: { width: 600, height: 400 },
    pareto: { width: 640, height: 400 },
    pictorial: { width: 600, height: 400 },
    pyramid: { width: 600, height: 400 },
    sankey: { width: 600, height: 400 },
    streamgraph: { width: 700, height: 420 },
    treemap: { width: 600, height: 400 },
    variwide: { width: 600, height: 400 },
    wordCloud: { width: 800, height: 500 },
    gauge: { width: 360, height: 280 },
    map: { width: 1000, height: 500 },
    sparkline: { width: 120, height: 30 },
    polar: { width: 360, height: 360 },
    polarBar: { width: 400, height: 400 },
    radar: { width: 360, height: 360 },
    sunburst: { width: 400, height: 400 }
} as const

/*********************************************************
 * CHART_ASPECT_RATIO
 *
 * @description
 * Height-to-width ratio enforced on charts whose geometry must not
 * be distorted (radial, gauge, map).
 ********************************************************/
export const CHART_ASPECT_RATIO = {
    radial: 1,
    gauge: 280 / 360,
    map: 0.5
} as const
