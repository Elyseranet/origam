import { CHART_AXIS_LABEL_CHAR_WIDTH, CHART_AXIS_LABEL_MIN_GAP } from '../../consts/Chart/chart-axis.const'
import type { IChartAxisLabelSlot } from '../../interfaces/Chart/chart-axis.interface'
import type { IChartTick } from '../../interfaces/Chart/chart.interface'

/*********************************************************
 * measureWidestAxisLabel
 *
 * @description
 * Measured width of the longest X-axis label under `root`, or `null`
 * when it cannot be measured (server rendering, no labels).
 *
 * @param root Element containing the X-axis labels.
 * @returns The width in SVG units, or `null`.
 *
 * @remarks
 * These helpers live outside the `.vue`: the published `.vue` files have no
 * types, so a typed ref or lambda there would be an error for consumers who
 * type-check them.
 ********************************************************/
export function measureWidestAxisLabel (root: ParentNode | null): number | null {
    if (!root) return null
    const nodes = Array.from(root.querySelectorAll<SVGTextContentElement>('.origam-chart__axis-label--x'))
    let widest = 0
    for (const node of nodes) {
        const length = typeof node.getComputedTextLength === 'function' ? node.getComputedTextLength() : 0
        if (length > widest) widest = length
    }
    return widest > 0 ? widest : null
}

/*********************************************************
 * decimateAxisTicks
 *
 * @description
 * Marks which X-axis labels to show, keeping one label in N so that
 * neighbouring labels never overlap.
 *
 * @param ticks Axis ticks with their positions.
 * @param format Formats a tick value into its label.
 * @param measured Measured width of the longest label, or `null` to
 * estimate it.
 * @returns Each tick with its index and whether its label is shown.
 *
 * @remarks
 * N = ceil((label width + minimum gap) / smallest tick spacing). The
 * estimate (characters x `CHART_AXIS_LABEL_CHAR_WIDTH`) is identical on
 * server and client.
 ********************************************************/
export function decimateAxisTicks (
    ticks: Array<IChartTick>,
    format: (value: number | string) => string,
    measured: number | null
): Array<IChartAxisLabelSlot> {
    let longest = 0
    for (const tick of ticks) longest = Math.max(longest, format(tick.value).length)
    const widest = measured ?? longest * CHART_AXIS_LABEL_CHAR_WIDTH

    let pitch = Infinity
    let previous: number | undefined
    for (const tick of ticks) {
        if (previous !== undefined) pitch = Math.min(pitch, Math.abs(tick.position - previous))
        previous = tick.position
    }
    const step = Number.isFinite(pitch) && pitch > 0 ? Math.max(1, Math.ceil((widest + CHART_AXIS_LABEL_MIN_GAP) / pitch)) : 1

    return ticks.map((tick, i) => ({ tick, i, shown: i % step === 0 }))
}
