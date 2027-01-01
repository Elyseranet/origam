import OrigamChartPolar from '../../components/Chart/OrigamChartPolar.vue'

import { CHART_POLAR_KIND } from '../../enums/Chart/chart-polar.enum'

/*********************************************************
 * TChartPolarKind
 *
 * @description
 * Chart types rendered by `<OrigamChartPolar>`: `pie` (closed wedges) or
 * `donut` (ring).
 ********************************************************/
export type TChartPolarKind = `${CHART_POLAR_KIND}`

/*********************************************************
 * TOrigamChartPolar
 *
 * @description
 * Instance type of `<OrigamChartPolar>`, for typing a template ref.
 ********************************************************/
export type TOrigamChartPolar = InstanceType<typeof OrigamChartPolar>
