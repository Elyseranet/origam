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
    /*********************************************************
     * NORMAL
     *
     * @description
     * Series are stacked using their raw absolute values; the Y-axis spans 0 to max(stack total).
     ********************************************************/
    NORMAL = 'normal',
    /*********************************************************
     * PERCENT
     *
     * @description
     * Each stack is normalised to 100%. The Y-axis is fixed at 0–100 and the tooltip shows both the raw
     * value and its share.
     ********************************************************/
    PERCENT = 'percent'
}

export enum CHART_TYPE {
    /*********************************************************
     * LINE
     *
     * @description
     * Standard line chart.
     ********************************************************/
    LINE = 'line',
    /*********************************************************
     * AREA
     *
     * @description
     * Area chart with filled region.
     ********************************************************/
    AREA = 'area',
    /*********************************************************
     * BAR
     *
     * @description
     * Horizontal bar chart.
     ********************************************************/
    BAR = 'bar',
    /*********************************************************
     * COLUMN
     *
     * @description
     * Vertical column chart.
     ********************************************************/
    COLUMN = 'column',
    /*********************************************************
     * PIE
     *
     * @description
     * Full pie chart.
     ********************************************************/
    PIE = 'pie',
    /*********************************************************
     * DONUT
     *
     * @description
     * Donut chart (pie with hollow center).
     ********************************************************/
    DONUT = 'donut',
    /*********************************************************
     * SCATTER
     *
     * @description
     * Scatter plot.
     ********************************************************/
    SCATTER = 'scatter',
    /*********************************************************
     * RADAR
     *
     * @description
     * Radar / spider chart.
     ********************************************************/
    RADAR = 'radar',
    /*********************************************************
     * SPLINE
     *
     * @description
     * Smooth curved line chart.
     ********************************************************/
    SPLINE = 'spline',
    /*********************************************************
     * STEPPED_LINE
     *
     * @description
     * Step line chart.
     ********************************************************/
    STEPPED_LINE = 'stepped-line',
    /*********************************************************
     * GAUGE
     *
     * @description
     * Gauge chart (speedometer style).
     ********************************************************/
    GAUGE = 'gauge',
    /*********************************************************
     * PYRAMID
     *
     * @description
     * Pyramid chart.
     ********************************************************/
    PYRAMID = 'pyramid',
    /*********************************************************
     * FUNNEL
     *
     * @description
     * Funnel chart for conversion steps.
     ********************************************************/
    FUNNEL = 'funnel',
    /*********************************************************
     * HONEYCOMB
     *
     * @description
     * Hexagonal honeycomb chart.
     ********************************************************/
    HONEYCOMB = 'honeycomb',
    /*********************************************************
     * TREEMAP
     *
     * @description
     * Treemap layout chart.
     ********************************************************/
    TREEMAP = 'treemap',
    /*********************************************************
     * SANKEY
     *
     * @description
     * Sankey flow diagram.
     ********************************************************/
    SANKEY = 'sankey',
    /*********************************************************
     * WORD_CLOUD
     *
     * @description
     * Word cloud visualization.
     ********************************************************/
    WORD_CLOUD = 'word-cloud',
    /*********************************************************
     * HEATMAP
     *
     * @description
     * Heatmap grid chart.
     ********************************************************/
    HEATMAP = 'heatmap',
    /*********************************************************
     * SUNBURST
     *
     * @description
     * Sunburst hierarchical chart.
     ********************************************************/
    SUNBURST = 'sunburst',
    /*********************************************************
     * BOX_PLOT
     *
     * @description
     * Box-and-whisker plot.
     ********************************************************/
    BOX_PLOT = 'box-plot',
    /*********************************************************
     * PICTORIAL
     *
     * @description
     * Pictorial bar chart using symbols.
     ********************************************************/
    PICTORIAL = 'pictorial',
    /*********************************************************
     * CANDLESTICK
     *
     * @description
     * OHLC candlestick chart.
     ********************************************************/
    CANDLESTICK = 'candlestick',
    /*********************************************************
     * STREAMGRAPH
     *
     * @description
     * Streamgraph (flowing area chart).
     ********************************************************/
    STREAMGRAPH = 'streamgraph',
    /*********************************************************
     * VARIWIDE
     *
     * @description
     * Variwide chart with variable column widths.
     ********************************************************/
    VARIWIDE = 'variwide',
    /*********************************************************
     * POLAR_BAR
     *
     * @description
     * Polar bar chart (radial bars).
     ********************************************************/
    POLAR_BAR = 'polar-bar',
    /*********************************************************
     * BULLET
     *
     * @description
     * Bullet chart for performance vs. target.
     ********************************************************/
    BULLET = 'bullet',
    /*********************************************************
     * PARETO
     *
     * @description
     * Pareto chart (bars + cumulative line).
     ********************************************************/
    PARETO = 'pareto',
    /*********************************************************
     * MAP
     *
     * @description
     * Geographic map chart.
     ********************************************************/
    MAP = 'map',
    /*********************************************************
     * SPARKLINE
     *
     * @description
     * Compact inline sparkline widget.
     ********************************************************/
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
    /*********************************************************
     * NONE
     *
     * @description
     * Straight segments.
     ********************************************************/
    NONE = 'none',
    /*********************************************************
     * CURVE
     *
     * @description
     * Smoothed curve.
     ********************************************************/
    CURVE = 'curve',
    /*********************************************************
     * MONOTONE
     *
     * @description
     * Smoothed curve that does not overshoot the data points.
     ********************************************************/
    MONOTONE = 'monotone'
}
