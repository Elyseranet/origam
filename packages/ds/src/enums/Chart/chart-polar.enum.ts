/**
 * Enum form of `TChartPolarKind`. Two values; mirrors the polar
 * family's `type` prop surface.
 */
export enum CHART_POLAR_KIND {
    /*********************************************************
     * PIE
     *
     * @description
     * Full pie chart — segments fill the entire circle.
     ********************************************************/
    PIE = 'pie',
    /*********************************************************
     * DONUT
     *
     * @description
     * Donut chart — segments form a ring around a hollow center.
     ********************************************************/
    DONUT = 'donut'
}
