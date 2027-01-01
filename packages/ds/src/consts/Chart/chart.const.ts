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
 *
 * @remarks
 * Every `OrigamChart*.vue` repeats the literal in `withDefaults()`, which
 * cannot resolve an imported const. `useChartAnimationStyle` compares
 * against it to tell the untouched default from a value set by a theme or
 * the consumer.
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
 *
 * @remarks
 * The eight `INTENT` members; `resolveColor` in `chart.composable.ts` turns
 * them into CSS.
 ********************************************************/
export const CHART_DEFAULT_PALETTE: Array<TIntent> = [
    /*********************************************************
     * INTENT.PRIMARY
     *
     * @description
     * Primary intent color of the default series palette.
     ********************************************************/
    INTENT.PRIMARY,
    /*********************************************************
     * INTENT.SUCCESS
     *
     * @description
     * Success intent color of the default series palette.
     ********************************************************/
    INTENT.SUCCESS,
    /*********************************************************
     * INTENT.WARNING
     *
     * @description
     * Warning intent color of the default series palette.
     ********************************************************/
    INTENT.WARNING,
    /*********************************************************
     * INTENT.DANGER
     *
     * @description
     * Danger intent color of the default series palette.
     ********************************************************/
    INTENT.DANGER,
    /*********************************************************
     * INTENT.INFO
     *
     * @description
     * Info intent color of the default series palette.
     ********************************************************/
    INTENT.INFO,
    /*********************************************************
     * INTENT.SECONDARY
     *
     * @description
     * Secondary intent color of the default series palette.
     ********************************************************/
    INTENT.SECONDARY,
    /*********************************************************
     * INTENT.GHOST
     *
     * @description
     * Ghost intent color of the default series palette.
     ********************************************************/
    INTENT.GHOST,
    /*********************************************************
     * INTENT.NEUTRAL
     *
     * @description
     * Neutral intent color of the default series palette.
     ********************************************************/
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
 *
 * @remarks
 * Ranges legitimately collapse to 0. This divisor gives a huge but finite
 * ratio that the surrounding clamps absorb, where 0 would put `Infinity` or
 * `NaN` in SVG attributes.
 ********************************************************/
export const CHART_EPSILON = 1e-9

/*********************************************************
 * CHART_DASH_ARRAY_SOLID
 *
 * @description
 * `stroke-dasharray` of a solid plot line.
 *
 * @remarks
 * These are the values behind `IChartPlotLine['dash']`: SVG expects a dash
 * length and a gap length, and `none` is the keyword for a continuous line.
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
 *
 * @remarks
 * Low enough for the series drawn over the band to stay readable.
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
 *
 * @remarks
 * The label sits above a horizontal line and to the right of a vertical one.
 ********************************************************/
export const CHART_PLOT_LINE_LABEL_OFFSET = 4
/*********************************************************
 * CHART_PLOT_LINE_LABEL_TOP_OFFSET
 *
 * @description
 * Distance, in SVG user units, from the top of the plot to the label
 * of a vertical plot line.
 *
 * @remarks
 * Keeps the text clear of the plot edge.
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
 *
 * @remarks
 * The head grows with the stroke width (`WIDTH_FACTOR`) but never goes below
 * this.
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
 *
 * @remarks
 * Enough for sub-pixel accuracy without bloating the `points` attribute.
 ********************************************************/
export const CHART_ANNOTATION_ARROWHEAD_PRECISION = 2

/*********************************************************
 * CHART_ANNOTATION_LABEL_CHAR_WIDTH
 *
 * @description
 * Average character width used to estimate the width of a `label`
 * annotation bubble.
 *
 * @remarks
 * SVG offers no synchronous text measurement here, so the width is the
 * character count times this, plus `PADDING` on each side, floored at
 * `MIN_WIDTH` so short labels stay readable. The height is fixed.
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
 *
 * @remarks
 * The axis is pinned to 0-100 whatever the data, so scales stay comparable
 * between charts.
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
 *
 * @remarks
 * Five grid lines on the fixed axis.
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
 *
 * @remarks
 * D3-like: the raw range / tick count ratio is normalised into [1, 10) and
 * takes the first rung whose `below` bound it fits; the last rung has no
 * upper bound.
 ********************************************************/
export const CHART_NICE_STEP_LADDER = [
    /*********************************************************
     * { below: 1.5, step: 1 }
     *
     * @description
     * A normalized tick interval below 1.5 is rounded to a step of 1.
     ********************************************************/
    { below: 1.5, step: 1 },
    /*********************************************************
     * { below: 3, step: 2 }
     *
     * @description
     * A normalized tick interval below 3 is rounded to a step of 2.
     ********************************************************/
    { below: 3, step: 2 },
    /*********************************************************
     * { below: 7, step: 5 }
     *
     * @description
     * A normalized tick interval below 7 is rounded to a step of 5.
     ********************************************************/
    { below: 7, step: 5 },
    /*********************************************************
     * { below: Number.POSITIVE_INFINITY, step: 10 }
     *
     * @description
     * Any larger normalized tick interval is rounded to a step of 10.
     ********************************************************/
    { below: Number.POSITIVE_INFINITY, step: 10 }
] as const

/*********************************************************
 * CHART_BAR_SLOT_FILL_RATIO
 *
 * @description
 * Fraction of a category slot occupied by its bars; the rest is the
 * gap between categories.
 *
 * @remarks
 * In grouped (non-stacked) mode the filled width is then shared between the
 * visible series.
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
 *
 * @remarks
 * Outer radius = half the smallest side of the plot, minus
 * `CHART_PIE_RADIUS_INSET` so the ring never touches the frame, floored here
 * so a tiny plot still shows a disc.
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
 *
 * @remarks
 * Same rule as the pie radius, with a wider inset.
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
 *
 * @remarks
 * As soon as one point has a `z`, radii are scaled linearly from the
 * chart-wide Z range to `MIN`..`MAX`.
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
 *
 * @remarks
 * Used only when the slice has neither a `categories` entry nor an object
 * datum with an `x` label.
 ********************************************************/
export const CHART_SLICE_LABEL_PREFIX = 'Slice'

/*********************************************************
 * CHART_SVG_ROLE
 *
 * @description
 * ARIA role of the root `<svg>` of charts with focusable data
 * points: `group` keeps its accessible name and still announces the
 * points.
 *
 * @remarks
 * Never `img`: it makes its subtree presentational, so a screen reader would
 * announce only the picture while the keyboard stops on each point (axe
 * `nested-interactive`, WCAG 4.1.2).
 ********************************************************/
export const CHART_SVG_ROLE = 'group'

/*********************************************************
 * CHART_POINT_ATTR
 *
 * @description
 * Data attribute carried by every focusable data point of a chart,
 * used for keyboard navigation.
 *
 * @remarks
 * `useChartRoving` selects on it: the other `role="button"` elements of a
 * chart, such as zoom reset, keep their own tab stop.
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
 *
 * @remarks
 * Points without it form one series, so a vertical arrow key is never dead
 * (the listbox / radio group pattern).
 ********************************************************/
export const CHART_SERIES_ATTR = 'data-chart-series'

/*********************************************************
 * CHART_ROVING_KEY_ACTIONS
 *
 * @description
 * Keyboard navigation of a chart: Left/Right move between points,
 * Up/Down between series, Home/End jump to the first or last point.
 *
 * @remarks
 * The chart has a single tab stop. Enter and Space are handled by each point
 * (same emit as a click); Tab is left to the browser and leaves the chart.
 ********************************************************/
export const CHART_ROVING_KEY_ACTIONS: Readonly<Record<string, TChartRovingAction>> = {
    /*********************************************************
     * ArrowRight
     *
     * @description
     * Moves focus to the next data point.
     ********************************************************/
    ArrowRight: 'next',
    /*********************************************************
     * ArrowLeft
     *
     * @description
     * Moves focus to the previous data point.
     ********************************************************/
    ArrowLeft: 'previous',
    /*********************************************************
     * ArrowDown
     *
     * @description
     * Moves focus to the next series.
     ********************************************************/
    ArrowDown: 'nextSeries',
    /*********************************************************
     * ArrowUp
     *
     * @description
     * Moves focus to the previous series.
     ********************************************************/
    ArrowUp: 'previousSeries',
    /*********************************************************
     * Home
     *
     * @description
     * Moves focus to the first data point.
     ********************************************************/
    Home: 'first',
    /*********************************************************
     * End
     *
     * @description
     * Moves focus to the last data point.
     ********************************************************/
    End: 'last'
}

/*********************************************************
 * CHART_AXIS_LABEL_CHAR_WIDTH
 *
 * @description
 * Estimated width of one X-axis label character, used to decide how
 * many labels to skip before the text is measured.
 *
 * @remarks
 * Pixels per character, sized on a wide glyph of the default 0.75rem font;
 * only used before mount (SSR), so a much larger
 * `--origam-chart__axis-label---font-size` can be underestimated on that
 * first render. `CHART_AXIS_LABEL_MIN_GAP` still applies once measured.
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
 *
 * @remarks
 * Also used when the box measures zero. Server and client first renders stay
 * identical; charts with an imposed `CHART_ASPECT_RATIO` keep a fallback at
 * that same ratio.
 ********************************************************/
export const CHART_SIZE_FALLBACK = {
    /*********************************************************
     * boxPlot
     *
     * @description
     * Size used for the box plot until its container is measured.
     ********************************************************/
    boxPlot: { width: 600, height: 400 },
    /*********************************************************
     * bullet
     *
     * @description
     * Size used for the bullet chart until its container is measured.
     ********************************************************/
    bullet: { width: 600, height: 400 },
    /*********************************************************
     * candlestick
     *
     * @description
     * Size used for the candlestick chart until its container is measured.
     ********************************************************/
    candlestick: { width: 600, height: 400 },
    /*********************************************************
     * pareto
     *
     * @description
     * Size used for the Pareto chart until its container is measured.
     ********************************************************/
    pareto: { width: 640, height: 400 },
    /*********************************************************
     * pictorial
     *
     * @description
     * Size used for the pictorial chart until its container is measured.
     ********************************************************/
    pictorial: { width: 600, height: 400 },
    /*********************************************************
     * pyramid
     *
     * @description
     * Size used for the pyramid chart until its container is measured.
     ********************************************************/
    pyramid: { width: 600, height: 400 },
    /*********************************************************
     * sankey
     *
     * @description
     * Size used for the Sankey diagram until its container is measured.
     ********************************************************/
    sankey: { width: 600, height: 400 },
    /*********************************************************
     * streamgraph
     *
     * @description
     * Size used for the streamgraph until its container is measured.
     ********************************************************/
    streamgraph: { width: 700, height: 420 },
    /*********************************************************
     * treemap
     *
     * @description
     * Size used for the treemap until its container is measured.
     ********************************************************/
    treemap: { width: 600, height: 400 },
    /*********************************************************
     * variwide
     *
     * @description
     * Size used for the variwide chart until its container is measured.
     ********************************************************/
    variwide: { width: 600, height: 400 },
    /*********************************************************
     * wordCloud
     *
     * @description
     * Size used for the word cloud until its container is measured.
     ********************************************************/
    wordCloud: { width: 800, height: 500 },
    /*********************************************************
     * gauge
     *
     * @description
     * Size used for the gauge until its container is measured.
     ********************************************************/
    gauge: { width: 360, height: 280 },
    /*********************************************************
     * map
     *
     * @description
     * Size used for the map chart until its container is measured.
     ********************************************************/
    map: { width: 1000, height: 500 },
    /*********************************************************
     * sparkline
     *
     * @description
     * Size used for the sparkline until its container is measured.
     ********************************************************/
    sparkline: { width: 120, height: 30 },
    /*********************************************************
     * polar
     *
     * @description
     * Size used for the polar chart until its container is measured.
     ********************************************************/
    polar: { width: 360, height: 360 },
    /*********************************************************
     * polarBar
     *
     * @description
     * Size used for the polar bar chart until its container is measured.
     ********************************************************/
    polarBar: { width: 400, height: 400 },
    /*********************************************************
     * radar
     *
     * @description
     * Size used for the radar chart until its container is measured.
     ********************************************************/
    radar: { width: 360, height: 360 },
    /*********************************************************
     * sunburst
     *
     * @description
     * Size used for the sunburst chart until its container is measured.
     ********************************************************/
    sunburst: { width: 400, height: 400 }
} as const

/*********************************************************
 * CHART_ASPECT_RATIO
 *
 * @description
 * Height-to-width ratio enforced on charts whose geometry must not
 * be distorted (radial, gauge, map).
 *
 * @remarks
 * Applied by `useChartSize` (`aspectRatio` option): `radial` is a circle
 * (1:1), `gauge` a half ring (280 / 360), `map` a 2:1 planisphere.
 ********************************************************/
export const CHART_ASPECT_RATIO = {
    /*********************************************************
     * radial
     *
     * @description
     * Height to width ratio of radial charts: square.
     ********************************************************/
    radial: 1,
    /*********************************************************
     * gauge
     *
     * @description
     * Height to width ratio of the gauge.
     ********************************************************/
    gauge: 280 / 360,
    /*********************************************************
     * map
     *
     * @description
     * Height to width ratio of the map: twice as wide as tall.
     ********************************************************/
    map: 0.5
} as const
