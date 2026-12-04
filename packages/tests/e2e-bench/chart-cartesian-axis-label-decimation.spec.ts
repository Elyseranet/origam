import { expect, test, type Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * OrigamChartCartesian — les etiquettes de l'axe X se chevauchent-elles ? (#1325)
 * Migrated from `e2e/chart-cartesian-axis-label-decimation.spec.ts` (#1727, L1).
 * Variant « Responsive width » → one `html:div` of the given width holding the chart.
 * Mesure dans un vrai navigateur : boites des <text> VISIBLES de l'axe X, deux a deux.
 */
const FIXTURE_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const FIXTURE_SALES_SERIES = [
    { name: 'Sales 2025', data: [12, 18, 22, 19, 25, 32, 28, 33, 30, 36, 39, 42], color: 'primary' },
    { name: 'Sales 2026', data: [16, 22, 25, 23, 30, 38, 35, 41, 39, 45, 48, 52], color: 'success' }
]

const svgOf = (page: Page, width: number) =>
    page.locator(`[data-cy="origam-chart-cartesian-responsive-${ width }"] [data-cy="origam-chart-cartesian-svg"]`)

const measure = (page: Page, width: number) =>
    svgOf(page, width).evaluate((svg: SVGSVGElement) => {
        const boxes = (Array.from(svg.querySelectorAll('.origam-chart__axis-label--x')) as SVGGraphicsElement[])
            .filter((e) => getComputedStyle(e).visibility !== 'hidden')
            .map((e) => e.getBoundingClientRect())
            .filter((r) => r.width > 0)
        let overlaps = 0
        for (let i = 0; i < boxes.length; i++) {
            for (let j = i + 1; j < boxes.length; j++) {
                const a = boxes[i]
                const b = boxes[j]
                if (a.left < b.right && b.left < a.right) overlaps++
            }
        }
        return { count: boxes.length, overlaps, widths: boxes.map((r) => Math.round(r.width * 10) / 10), lefts: boxes.map((r) => Math.round(r.left)) }
    })

const open = async (page: Page, width: number) => {
    await page.setViewportSize({ width: 1200, height: 900 })
    await openBench(page, instance('html:div', {
        style: `width: ${ width }px; max-width: 100%; margin-bottom: 1rem`,
        'data-cy': `origam-chart-cartesian-responsive-${ width }`
    }, {
        id: 'box',
        children: { default: [instance('OrigamChartCartesian', { type: 'line', series: FIXTURE_SALES_SERIES, categories: FIXTURE_MONTHS, title: `${ width }px container` }, { id: 'chart' })] }
    }))
    await svgOf(page, width).waitFor()
    // the axis decimates on the measured width, which lands after the first paint
    await expect.poll(async () => (await measure(page, width)).count, { timeout: 6000 }).toBeGreaterThan(1)
}

for (const width of [320, 600, 960]) {
    test(`#1325 aucune paire d'etiquettes X ne se chevauche a ${ width }px`, async ({ page }) => {
        await open(page, width)
        const m = await measure(page, width)
        expect(m.count).toBeGreaterThan(1)
        expect(m.overlaps).toBe(0)
    })
}

/* Police de l'axe grossie AVANT chargement : l'estimation (8 px/caractere) sous-evalue, seule la mesure tient. */
test('#1325 la mesure tient quand la police de l\'axe depasse l\'estimation (320px)', async ({ page }) => {
    await page.addInitScript(() => {
        document.addEventListener('DOMContentLoaded', () => {
            const style = document.createElement('style')
            style.textContent = ':root { --origam-chart__axis-label---font-size: 1.5rem; }'
            document.head.appendChild(style)
        })
    })
    await open(page, 320)
    const m = await measure(page, 320)
    expect(Math.max(...m.widths)).toBeGreaterThan(36)
    expect(m.count).toBeGreaterThan(1)
    expect(m.overlaps).toBe(0)
})
