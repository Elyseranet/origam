import OrigamChartSankey from '../../components/Chart/OrigamChartSankey.vue'

/*********************************************************
 * TOrigamChartSankey
 *
 * @description
 * Instance type of `<OrigamChartSankey>`, for typing a template ref.
 ********************************************************/
export type TOrigamChartSankey = InstanceType<typeof OrigamChartSankey>

/*********************************************************
 * TChartSankeyLinkSpec
 *
 * @description
 * Layout data of one Sankey link: source and target, value, colour, and the
 * band heights and Y positions of the ribbon at both ends.
 ********************************************************/
export type TChartSankeyLinkSpec = {
    index: number
    from: string
    to: string
    value: number
    color: string
    srcBandH: number
    tgtBandH: number
    srcY: number
    tgtY: number
}
