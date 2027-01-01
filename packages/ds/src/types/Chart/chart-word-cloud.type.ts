import { CHART_WORD_CLOUD_ROTATION } from '../../enums/Chart/chart-word-cloud.enum'
import OrigamChartWordCloud from '../../components/Chart/OrigamChartWordCloud.vue'

/**
 * Word rotation mode for `<OrigamChartWordCloud>`.
 * - `'none'`        — all words horizontal (0°).
 * - `'random'`      — uniform random angle in [-30°, 30°].
 * - `'orthogonal'`  — each word either 0° or 90° (parity-based for determinism).
 */
export type TChartWordCloudRotation = `${CHART_WORD_CLOUD_ROTATION}`

/*********************************************************
 * TOrigamChartWordCloud
 *
 * @description
 * Instance type of `<OrigamChartWordCloud>`, for typing a template ref.
 ********************************************************/
export type TOrigamChartWordCloud = InstanceType<typeof OrigamChartWordCloud>

/*********************************************************
 * TChartWordCloudRawDatum
 *
 * @description
 * Word accepted in `series[0].data` of `<OrigamChartWordCloud>`: its text,
 * weight and optional colour.
 ********************************************************/
export type TChartWordCloudRawDatum = {
    text: string
    value: number
    color?: string
}
