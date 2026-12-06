import { expect, test, type Page } from '@playwright/test'
import { CHART_SCENES } from './_support/chart-scenes'
import { instance, openBench } from './_support/bench'

/**
 * #1324 — le trace suit-il la boite du conteneur ? Migrated from
 * `e2e/chart-responsive-size.spec.ts` (#1727, L1). The story `Responsive width`
 * Variant of each chart (two containers, 480 and 960 px, a chart with no
 * height / width inside) is one scene of `html:div` roots, ONE container per test
 * (the scene travels in the URL: two copies of the 168-cell heatmap never became
 * ready); the data of each chart is `_support/chart-scenes.ts`. The page is 1400 px wide, so the
 * containers keep their width (Histoire's sandbox iframe could be narrower).
 */
const sceneOf = (tag: string) => CHART_SCENES.find((s) => s.tag === tag)!

const RECTANGULAR = [
    'box-plot', 'bullet', 'candlestick', 'heatmap', 'pareto', 'pictorial', 'pyramid', 'sankey', 'streamgraph', 'treemap', 'variwide', 'word-cloud'
] as const
/* Charts a rapport hauteur / largeur impose : cercle 1:1, jauge 280/360, carte 2:1. */
const RADIAL = [
    ['gauge', 280 / 360], ['polar', 1], ['polar-bar', 1], ['radar', 1], ['sunburst', 1], ['map', 0.5]
] as const

const open = async (page: Page, tag: string, widths: number[]) => {
    await page.setViewportSize({ width: 1400, height: 1000 })
    const scene = sceneOf(tag)
    await openBench(page, widths.map((w) => instance('html:div', {
        style: `width: ${ w }px; max-width: 100%; margin-bottom: 1rem`,
        'data-cy': `origam-chart-${ tag }-responsive-${ w }`
    }, {
        id: `box-${ w }`,
        children: { default: [instance(scene.component, scene.tag === 'sparkline' || scene.tag === 'map' ? scene.props : { ...scene.props, title: `${ w }px container` }, { id: `chart-${ w }` })] }
    })))
}

const measure = async (page: Page, tag: string, width: number) => {
    const svg = page.locator(`[data-cy="origam-chart-${ tag }-responsive-${ width }"] [data-cy="origam-chart-${ tag }-svg"]`)
    await svg.waitFor()
    const read = () => svg.evaluate((el: SVGSVGElement, cy: string) => {
        const box = el.getBoundingClientRect()
        const host = el.closest(`[data-cy="${ cy }"]`)!.getBoundingClientRect()
        return { hostWidth: host.width, svgWidth: box.width, svgHeight: box.height, vbWidth: el.viewBox.baseVal.width, vbHeight: el.viewBox.baseVal.height }
    }, `origam-chart-${ tag }-responsive-${ width }`)
    // Laisse le ResizeObserver converger (deux passes au plus pour le mode carre).
    await expect.poll(async () => { const m = await read(); return Math.abs(m.vbWidth - m.svgWidth) + Math.abs(m.vbHeight - m.svgHeight) }, { timeout: 6000 }).toBeLessThan(4)
    return read()
}

for (const tag of RECTANGULAR) {
    for (const width of [480, 960]) {
        test(`#1324 ${ tag } : le viewBox suit la boite du conteneur a ${ width }px`, async ({ page }) => {
            await open(page, tag, [width])
            const m = await measure(page, tag, width)
            expect(m.hostWidth - m.svgWidth).toBeLessThan(40)
            expect(Math.abs(m.vbWidth - m.svgWidth)).toBeLessThan(2)
            expect(Math.abs(m.vbHeight - m.svgHeight)).toBeLessThan(2)
        })
    }
}

for (const [tag, ratio] of RADIAL) {
    for (const width of [480, 960]) {
        test(`#1324 ${ tag } : largeur = conteneur, hauteur = largeur x ${ ratio.toFixed(3) } a ${ width }px`, async ({ page }) => {
            await open(page, tag, [width])
            const m = await measure(page, tag, width)
            expect(m.hostWidth - m.svgWidth).toBeLessThan(40)
            expect(Math.abs(m.vbWidth - m.svgWidth)).toBeLessThan(2)
            expect(Math.abs(m.vbHeight - m.vbWidth * ratio)).toBeLessThan(2)
            expect(Math.abs(m.svgHeight - m.svgWidth * ratio)).toBeLessThan(2)
        })
    }
}

/* Sparkline : le viewBox suit la boite et rien n'est deforme (marqueur rond, de taille constante). */
const markerBox = (page: Page, width: number) =>
    page.locator(`[data-cy="origam-chart-sparkline-responsive-${ width }"] .origam-chart-sparkline__marker`).first()
        .evaluate((c: SVGCircleElement) => { const r = c.getBoundingClientRect(); return { w: r.width, h: r.height } })

for (const width of [480, 960]) {
    test(`#1324 Sparkline : viewBox = boite, marqueur circulaire a ${ width }px`, async ({ page }) => {
        await open(page, 'sparkline', [width])
        const m = await measure(page, 'sparkline', width)
        const marker = await markerBox(page, width)
        expect(Math.abs(m.vbWidth - m.svgWidth)).toBeLessThan(2)
        expect(Math.abs(m.vbHeight - m.svgHeight)).toBeLessThan(2)
        expect(Math.abs(marker.w - marker.h)).toBeLessThan(0.5)
    })
}

test('#1324 Sparkline : la taille du marqueur ne depend pas de la largeur', async ({ page }) => {
    await open(page, 'sparkline', [480, 960])
    await measure(page, 'sparkline', 480)
    const narrow = await markerBox(page, 480)
    await measure(page, 'sparkline', 960)
    const wide = await markerBox(page, 960)
    expect(Math.abs(narrow.w - wide.w)).toBeLessThan(0.5)
})
