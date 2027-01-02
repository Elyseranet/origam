/**
 * Enum form of `TChartCartesianKind`. Used by the cartesian family
 * component to switch on the chart topology without scattering
 * magic strings ('spline' / 'stepped-line') through the codebase.
 */
export enum CHART_CARTESIAN_KIND {
    /** Standard line chart connecting data points. */
    LINE = 'line',
    /** Area chart — fills the region below the line. */
    AREA = 'area',
    /** Horizontal bar chart. */
    BAR = 'bar',
    /** Vertical column chart. */
    COLUMN = 'column',
    /** Scatter plot — individual data points without connecting lines. */
    SCATTER = 'scatter',
    /** Smooth curved line using spline interpolation. */
    SPLINE = 'spline',
    /** Step line chart — data transitions as horizontal then vertical segments. */
    STEPPED_LINE = 'stepped-line'
}
