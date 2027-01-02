/**
 * Treemap layout algorithm identifiers.
 *
 * @see TChartTreemapAlgorithm
 */
export enum CHART_TREEMAP_ALGORITHM {
    /** Recursively partitions space to produce rectangles with aspect ratios as close to 1 as possible. */
    SQUARIFIED = 'squarified',
    /** Alternates horizontal and vertical splits at each depth level. */
    SLICE_DICE = 'slice-dice'
}
