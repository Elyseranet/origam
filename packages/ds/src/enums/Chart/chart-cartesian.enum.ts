/**
 * Enum form of `TChartCartesianKind`. Used by the cartesian family
 * component to switch on the chart topology without scattering
 * magic strings ('spline' / 'stepped-line') through the codebase.
 */
export enum CHART_CARTESIAN_KIND {
    /*********************************************************
     * LINE
     *
     * @description
     * Standard line chart connecting data points.
     ********************************************************/
    LINE = 'line',
    /*********************************************************
     * AREA
     *
     * @description
     * Area chart — fills the region below the line.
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
     * SCATTER
     *
     * @description
     * Scatter plot — individual data points without connecting lines.
     ********************************************************/
    SCATTER = 'scatter',
    /*********************************************************
     * SPLINE
     *
     * @description
     * Smooth curved line using spline interpolation.
     ********************************************************/
    SPLINE = 'spline',
    /*********************************************************
     * STEPPED_LINE
     *
     * @description
     * Step line chart — data transitions as horizontal then vertical segments.
     ********************************************************/
    STEPPED_LINE = 'stepped-line'
}
