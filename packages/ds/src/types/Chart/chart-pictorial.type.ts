import OrigamChartPictorial from '../../components/Chart/OrigamChartPictorial.vue'

import { CHART_PICTORIAL_MODE } from '../../enums/Chart/chart-pictorial.enum'

/*********************************************************
 * TChartPictorialMode
 *
 * @description
 * How a pictorial chart draws its values: `stack` or `fill`.
 ********************************************************/
export type TChartPictorialMode = `${CHART_PICTORIAL_MODE}`

/*********************************************************
 * TOrigamChartPictorial
 *
 * @description
 * Instance type of `<OrigamChartPictorial>`, for typing a template ref.
 ********************************************************/
export type TOrigamChartPictorial = InstanceType<typeof OrigamChartPictorial>
