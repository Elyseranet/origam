import type { CHART_HONEYCOMB_COLOR_MODE, CHART_HONEYCOMB_ORIENTATION } from '../../enums/Chart/chart-honeycomb.enum'
import OrigamChartHoneycomb from '../../components/Chart/OrigamChartHoneycomb.vue'

/*********************************************************
 * TChartHoneycombColorMode
 *
 * @description
 * Colouring of the honeycomb cells: by category or as a heatmap.
 ********************************************************/
export type TChartHoneycombColorMode = `${ CHART_HONEYCOMB_COLOR_MODE }`

/*********************************************************
 * TChartHoneycombOrientation
 *
 * @description
 * Orientation of the honeycomb hexagons: pointy top or flat top.
 ********************************************************/
export type TChartHoneycombOrientation = `${ CHART_HONEYCOMB_ORIENTATION }`

/*********************************************************
 * TOrigamChartHoneycomb
 *
 * @description
 * Instance type of `<OrigamChartHoneycomb>`, for typing a template ref.
 ********************************************************/
export type TOrigamChartHoneycomb = InstanceType<typeof OrigamChartHoneycomb>
