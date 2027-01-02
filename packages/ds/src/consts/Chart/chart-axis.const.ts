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
