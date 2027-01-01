import OrigamChartStreamgraph from '../../components/Chart/OrigamChartStreamgraph.vue'

import { CHART_STREAMGRAPH_OFFSET } from '../../enums/Chart/chart-streamgraph.enum'

/*********************************************************
 * TChartStreamgraphOffset
 *
 * @description
 * Baseline of a streamgraph: wiggle, silhouette, expand or zero.
 ********************************************************/
export type TChartStreamgraphOffset = `${CHART_STREAMGRAPH_OFFSET}`

/*********************************************************
 * TOrigamChartStreamgraph
 *
 * @description
 * Instance type of `<OrigamChartStreamgraph>`, for typing a template ref.
 ********************************************************/
export type TOrigamChartStreamgraph = InstanceType<typeof OrigamChartStreamgraph>
