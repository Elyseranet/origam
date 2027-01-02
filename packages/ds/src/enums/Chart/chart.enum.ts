/**
 * Stacking strategy for bar / column / area charts.
 *
 * - `NORMAL`  — series are stacked using their raw absolute values.
 *               The Y-axis spans `0 → max(stack total)`.
 * - `PERCENT` — each stack is normalised to 100 %. The Y-axis is
 *               fixed at `0 → 100` and tick labels default to the
 *               `${v}%` format. The tooltip shows both the raw value
 *               and its share of the stack.
 */
export enum CHART_STACKING {
    /** Series are stacked using their raw absolute values; the Y-axis spans 0 to max(stack total). */
    NORMAL = 'normal',
    /**
     * Each stack is normalised to 100%. The Y-axis is fixed at 0–100 and the tooltip shows both the raw
     * value and its share.
     */
    PERCENT = 'percent'
}

export enum CHART_TYPE {
    /** Standard line chart. */
    LINE = 'line',
    /** Area chart with filled region. */
    AREA = 'area',
    /** Horizontal bar chart. */
    BAR = 'bar',
    /** Vertical column chart. */
    COLUMN = 'column',
    /** Full pie chart. */
    PIE = 'pie',
    /** Donut chart (pie with hollow center). */
    DONUT = 'donut',
    /** Scatter plot. */
    SCATTER = 'scatter',
    /** Radar / spider chart. */
    RADAR = 'radar',
    /** Smooth curved line chart. */
    SPLINE = 'spline',
    /** Step line chart. */
    STEPPED_LINE = 'stepped-line',
    /** Gauge chart (speedometer style). */
    GAUGE = 'gauge',
    /** Pyramid chart. */
    PYRAMID = 'pyramid',
    /** Funnel chart for conversion steps. */
    FUNNEL = 'funnel',
    /** Hexagonal honeycomb chart. */
    HONEYCOMB = 'honeycomb',
    /** Treemap layout chart. */
    TREEMAP = 'treemap',
    /** Sankey flow diagram. */
    SANKEY = 'sankey',
    /** Word cloud visualization. */
    WORD_CLOUD = 'word-cloud',
    /** Heatmap grid chart. */
    HEATMAP = 'heatmap',
    /** Sunburst hierarchical chart. */
    SUNBURST = 'sunburst',
    /** Box-and-whisker plot. */
    BOX_PLOT = 'box-plot',
    /** Pictorial bar chart using symbols. */
    PICTORIAL = 'pictorial',
    /** OHLC candlestick chart. */
    CANDLESTICK = 'candlestick',
    /** Streamgraph (flowing area chart). */
    STREAMGRAPH = 'streamgraph',
    /** Variwide chart with variable column widths. */
    VARIWIDE = 'variwide',
    /** Polar bar chart (radial bars). */
    POLAR_BAR = 'polar-bar',
    /** Bullet chart for performance vs. target. */
    BULLET = 'bullet',
    /** Pareto chart (bars + cumulative line). */
    PARETO = 'pareto',
    /** Geographic map chart. */
    MAP = 'map',
    /** Compact inline sparkline widget. */
    SPARKLINE = 'sparkline'
}

/**
 * Path smoothing strategy for `line` / `area` / `spline` charts.
 *
 * - `NONE`     — straight line segments between data points (default).
 * - `CURVE`    — cubic Bezier between every pair of points using a
 *                tangent estimation a la Catmull-Rom. Visually smoother
 *                but slightly overshoots at sharp peaks.
 * - `MONOTONE` — monotone cubic interpolation (Fritsch-Carlson). Smooth
 *                like `CURVE` but guaranteed not to overshoot — what most
 *                "spline" demos show. Used as the implicit default for
 *                `type='spline'`.
 *
 * Note: `'stepped-line'` is a `CHART_TYPE`, not a smoothing value —
 * staircase is a different topology (right-angle connections), not a
 * curve choice. See `CHART_CARTESIAN_KIND`.
 */
export enum CHART_SMOOTHING {
    /** Straight segments. */
    NONE = 'none',
    /** Smoothed curve. */
    CURVE = 'curve',
    /** Smoothed curve that does not overshoot the data points. */
    MONOTONE = 'monotone'
}
