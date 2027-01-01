import { CHART_PYRAMID_KIND } from '../../enums/Chart/chart-pyramid.enum'
import OrigamChartPyramid from '../../components/Chart/OrigamChartPyramid.vue'

/**
 * The two rendering modes of the pyramid / funnel family.
 *
 * - `'pyramid'` — narrow at the top, widening toward the bottom.
 * - `'funnel'`  — wide at the top, narrowing toward the bottom
 *                 (classic conversion funnel shape).
 */
export type TChartPyramidKind = `${CHART_PYRAMID_KIND}`

/*********************************************************
 * TOrigamChartPyramid
 *
 * @description
 * Instance type of `<OrigamChartPyramid>`, for typing a template ref.
 ********************************************************/
export type TOrigamChartPyramid = InstanceType<typeof OrigamChartPyramid>
