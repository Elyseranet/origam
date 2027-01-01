export enum CHART_STREAMGRAPH_OFFSET {
    /*********************************************************
     * WIGGLE
     *
     * @description
     * Minimises the sum of squared slopes; produces the classic stream shape.
     ********************************************************/
    WIGGLE = 'wiggle',
    /*********************************************************
     * SILHOUETTE
     *
     * @description
     * Centers the stream around zero, giving a symmetric silhouette.
     ********************************************************/
    SILHOUETTE = 'silhouette',
    /*********************************************************
     * EXPAND
     *
     * @description
     * Normalises values so the total at each point fills the full height (0–1).
     ********************************************************/
    EXPAND = 'expand',
    /*********************************************************
     * ZERO
     *
     * @description
     * All streams are stacked from a fixed zero baseline.
     ********************************************************/
    ZERO = 'zero'
}
