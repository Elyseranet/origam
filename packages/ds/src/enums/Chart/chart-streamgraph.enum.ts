export enum CHART_STREAMGRAPH_OFFSET {
    /** Minimises the sum of squared slopes; produces the classic stream shape. */
    WIGGLE = 'wiggle',
    /** Centers the stream around zero, giving a symmetric silhouette. */
    SILHOUETTE = 'silhouette',
    /** Normalises values so the total at each point fills the full height (0–1). */
    EXPAND = 'expand',
    /** All streams are stacked from a fixed zero baseline. */
    ZERO = 'zero'
}
