/*********************************************************
 * CHART_ZOOM_MIN_VISIBLE_CATEGORIES
 *
 * @description
 * Minimum number of categories that must remain visible after a zoom
 * operation. Prevents the viewport from collapsing to zero width.
 ********************************************************/
export const CHART_ZOOM_MIN_VISIBLE_CATEGORIES = 2

/*********************************************************
 * CHART_ZOOM_WHEEL_STEP
 *
 * @description
 * Scroll-wheel zoom speed. Each wheel tick moves the window by this
 * fraction of the current visible range. `0.15` is ~15 % per notch
 * which matches Highcharts' feel without being jerky.
 ********************************************************/
export const CHART_ZOOM_WHEEL_STEP = 0.15

/*********************************************************
 * CHART_ZOOM_RESET_MIN_WIDTH
 *
 * @description
 * Minimum width of the "Reset zoom" pill, in SVG user units. The
 * pill widens to fit longer labels.
 *
 * @remarks
 * Do not turn it back into a fixed width: the centred label of longer
 * languages overflows the pill on both sides. The floor only avoids a tiny
 * click target.
 ********************************************************/
export const CHART_ZOOM_RESET_MIN_WIDTH = 64

/*********************************************************
 * CHART_ZOOM_RESET_PADDING_X
 *
 * @description
 * Horizontal padding on each side of the "Reset zoom" label, in SVG
 * user units.
 ********************************************************/
export const CHART_ZOOM_RESET_PADDING_X = 10

/*********************************************************
 * CHART_ZOOM_RESET_GAP
 *
 * @description
 * Gap, in SVG user units, between the "Reset zoom" pill and the
 * right edge of the plot area.
 ********************************************************/
export const CHART_ZOOM_RESET_GAP = 4
