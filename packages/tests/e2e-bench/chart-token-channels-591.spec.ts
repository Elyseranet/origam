import { appendFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

import { expect, test, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'
import type { IPlaygroundInstance } from '../../playground/src/interfaces/Scene/playground-instance.interface'

/**
 * #591 — famille Chart : reconciliation des canaux de theme morts. Migrated
 * from `e2e/chart-token-channels-591.spec.ts` (#1727, L1).
 *
 * 92 tokens que le SCSS de la famille Chart LISAIT sans qu'aucune feuille ne
 * les DECLARE viennent d'etre declares dans `light.css` / `dark.css` (et leurs
 * jumeaux SCSS), avec pour valeur exactement le repli litteral que le rendu
 * utilisait deja ; trois autres lectures ont ete renommees sur le nom canonique.
 * L'EXIGENCE : le rendu ne bouge pas d'un pixel. Cette spec mesure des VALEURS
 * ABSOLUES (jamais un simple ecart) sur sept variantes, dont `OrigamChartPolar`
 * qui n'a aucune spec dediee.
 *
 * ⛔ Playwright et pas Vitest : `getComputedStyle` sous jsdom ne resout JAMAIS un
 * `var()` (cf. CLAUDE.md). On interroge des LONGHANDS : `getPropertyValue()` sur
 * un raccourci rend `""` des qu'il contient un `var()`.
 *
 * Histoire → bench : `openVariant` + `selectHstOption('Legend Position','right')`
 * deviennent une scene `Design` + `setProps` ; la Variant est dans le document de
 * premier niveau, plus dans l'iframe `__sandbox`.
 */

test.describe.configure({ timeout: 90_000 })

const API_DATA = [
    { category: '/users', min: 12, q1: 18, median: 24, q3: 32, max: 58, outliers: [120, 180] },
    { category: '/products', min: 20, q1: 28, median: 38, q3: 52, max: 90, outliers: [150] },
    { category: '/orders', min: 45, q1: 58, median: 70, q3: 88, max: 132, outliers: [] },
    { category: '/payments', min: 80, q1: 95, median: 115, q3: 140, max: 200, outliers: [320, 450] },
    { category: '/auth', min: 8, q1: 12, median: 16, q3: 22, max: 40, outliers: [] }
]
const FIXTURE_API_SERIES = [
    { name: 'API response time (ms)', data: API_DATA }
]
const FIXTURE_TECH = [
    {
        name: 'Tech Portfolio',
        data: [
            { name: 'AAPL', value: 25 },
            { name: 'MSFT', value: 18 },
            { name: 'GOOG', value: 14 },
            { name: 'AMZN', value: 11 },
            { name: 'NVDA', value: 9 },
            { name: 'META', value: 7 },
            { name: 'TSLA', value: 5 },
            { name: 'ORCL', value: 4 },
            { name: 'IBM', value: 4 },
            { name: 'ADBE', value: 3 }
        ]
    }
]
const BUDGET_DATA = [
    {
        name: 'Engineering',
        value: 50,
        children: [
            {
                name: 'Frontend',
                value: 20,
                children: [
                    { name: 'Vue',     value: 8 },
                    { name: 'React',   value: 7 },
                    { name: 'Tooling', value: 5 }
                ]
            },
            {
                name: 'Backend',
                value: 20,
                children: [
                    { name: 'Node',   value: 10 },
                    { name: 'Python', value: 6 },
                    { name: 'Go',     value: 4 }
                ]
            },
            { name: 'DevOps', value: 10 }
        ]
    },
    {
        name: 'Marketing',
        value: 30,
        children: [
            { name: 'Digital', value: 20 },
            { name: 'Print',   value: 10 }
        ]
    },
    { name: 'Sales', value: 20 }
]
const FIXTURE_BUDGET_SERIES = [
    { name: 'Budget', data: BUDGET_DATA }
]
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0') + 'h')
const seedRandom = (seed: number): (() => number) => {
    let s = seed
    return () => {
        s = (s * 16807 + 0) % 2147483647
        return (s - 1) / 2147483646
    }
}
const buildActivityData = (): Array<{ x: number | string, y: number | string, value: number }> => {
    const rand = seedRandom(42)
    const data: Array<{ x: number | string, y: number | string, value: number }> = []
    for (const day of DAYS) {
        for (const hour of HOURS) {
            const base = rand() * 5
            const spike = rand() > 0.93 ? rand() * 45 : 0
            data.push({ x: hour, y: day, value: Math.round(base + spike) })
        }
    }
    return data
}
const FIXTURE_ACTIVITY = [
    { name: 'Commits', data: buildActivityData() }
]
const FIXTURE_FUNNEL_CATEGORIES = ['Visitors', 'Leads', 'Prospects', 'Demos', 'Customers']
const FIXTURE_FUNNEL = [
    { name: 'Pipeline', data: [1000, 600, 200, 80, 50] }
]
const FIXTURE_COUNTRIES = ['US', 'France', 'Germany', 'Japan', 'Brazil']
const FIXTURE_REVENUE_PIE = [
    { name: 'Revenue', data: [120, 80, 60, 45, 25] }
]

interface IProbe {
    /** Selecteur, dans le document. */
    selector: string
    /** Longhand CSS a lire. */
    property: string
    /** Valeur absolue attendue, telle que Chromium la calcule. */
    expected: string
}

interface ICase {
    name: string
    /** The scene of the Variant `Design`. */
    scene: IPlaygroundInstance
    probes: IProbe[]
    /** Props a changer sur l'instance montee APRES l'ouverture (le pilotage de controle Histoire). */
    prepare?: Record<string, unknown>
    /** Verification supplementaire greffee sur la page deja ouverte. */
    andThen?: (page: Page) => Promise<void>
}

const CASES: ICase[] = [
    {
        name: 'BoxPlot — les trois lectures renommees + la famille box',
        scene: instance('OrigamChartBoxPlot', { series: FIXTURE_API_SERIES, height: 400, boxWidth: 0.6, whiskerCapWidth: 0.4, title: 'API Response Time', subtitle: 'Distribution per endpoint (ms)', animated: false }, { id: 'c' }),
        probes: [
            { selector: '.origam-chart__grid-line', property: 'stroke', expected: 'rgba(0, 0, 0, 0.04)' },
            { selector: '.origam-chart__axis-line', property: 'stroke', expected: 'rgba(0, 0, 0, 0.08)' },
            { selector: '.origam-chart__axis-label', property: 'fill', expected: 'rgb(82, 82, 82)' },
            { selector: '.origam-chart__box-rect', property: 'fill-opacity', expected: '0.25' },
            { selector: '.origam-chart__box-rect', property: 'stroke-width', expected: '1.5px' },
            { selector: '.origam-chart__box-whisker', property: 'stroke-width', expected: '1.5px' },
            { selector: '.origam-chart__box-cap', property: 'stroke-width', expected: '2px' }
        ]
    },
    {
        name: 'Treemap — tuiles, deux rangs d etiquette, et la feuille qui declare',
        scene: instance('OrigamChartTreemap', { series: FIXTURE_TECH, title: 'Tech Portfolio', subtitle: '% allocation', colorScheme: [], animated: false, showLabel: true, algorithm: 'squarified', legendPosition: 'bottom', showLegend: true, showTooltip: true, height: 400 }, { id: 'c' }),
        andThen: (page) => assertSheetDeclares(page),
        probes: [
            { selector: '.origam-chart__treemap-tile', property: 'stroke', expected: 'rgb(247, 245, 239)' },
            { selector: '.origam-chart__treemap-tile', property: 'stroke-width', expected: '2px' },
            { selector: '.origam-chart__treemap-label', property: 'fill', expected: 'rgb(255, 255, 255)' },
            { selector: '.origam-chart__treemap-label', property: 'font-size', expected: '11px' },
            { selector: '.origam-chart__treemap-label', property: 'font-weight', expected: '600' }
        ]
    },
    {
        name: 'Sunburst — arcs, etiquettes, ligne de rappel',
        scene: instance('OrigamChartSunburst', { series: FIXTURE_BUDGET_SERIES, title: 'Budget Breakdown', subtitle: 'Q1 2026', innerRadius: 0.15, ringPadding: 1, legendPosition: 'bottom', showLegend: true, showLabel: true, animated: false, height: 380 }, { id: 'c' }),
        probes: [
            { selector: '.origam-chart__sunburst-arc', property: 'stroke', expected: 'rgb(247, 245, 239)' },
            { selector: '.origam-chart__sunburst-arc', property: 'stroke-width', expected: '1.5px' },
            { selector: '.origam-chart__sunburst-label', property: 'fill', expected: 'rgb(255, 255, 255)' },
            { selector: '.origam-chart__sunburst-label', property: 'font-size', expected: '10px' },
            { selector: '.origam-chart__sunburst-label', property: 'font-weight', expected: '500' }
        ]
    },
    {
        name: 'Heatmap — cellules et deux familles d etiquette',
        scene: instance('OrigamChartHeatmap', { series: FIXTURE_ACTIVITY, xCategories: HOURS, yCategories: DAYS, title: 'GitHub-style activity grid', subtitle: 'Commits per weekday × hour', colorRange: ['info', 'danger'], cellGap: 2, showLabel: true, showAxis: true, showGradientLegend: true, showLegend: true, legendPosition: 'bottom', height: 440, animated: false }, { id: 'c' }),
        probes: [
            { selector: '.origam-chart__heatmap-cell', property: 'stroke', expected: 'rgb(247, 245, 239)' },
            { selector: '.origam-chart__heatmap-cell', property: 'stroke-width', expected: '0.5px' },
            { selector: '.origam-chart__heatmap-axis-label', property: 'fill', expected: 'rgb(82, 82, 82)' },
            { selector: '.origam-chart__heatmap-axis-label', property: 'font-size', expected: '10px' }
        ]
    },
    {
        name: 'Gauge — piste et etiquette centrale',
        scene: instance('OrigamChartGauge', { series: [{ name: 'Value', data: [62], color: 'primary' }], gaugeMin: 0, gaugeMax: 100, gaugeUnit: '%', gaugeThickness: 18, gaugeShowEndpoints: true, gaugeShowValue: true, gaugeStartAngle: -2.3561944901923448, gaugeEndAngle: 2.3561944901923448, title: 'Completion', height: 300, animated: false }, { id: 'c' }),
        probes: [
            { selector: '.origam-chart__gauge-track', property: 'fill', expected: 'rgba(0, 0, 0, 0.04)' },
            { selector: '.origam-chart__gauge-label', property: 'fill', expected: 'rgb(27, 17, 39)' },
            { selector: '.origam-chart__gauge-label', property: 'font-size', expected: '24px' },
            { selector: '.origam-chart__gauge-label', property: 'font-weight', expected: '700' }
        ]
    },
    {
        name: 'Pyramid — tranches et etiquette interieure',
        scene: instance('OrigamChartPyramid', { type: 'funnel', series: FIXTURE_FUNNEL, categories: FIXTURE_FUNNEL_CATEGORIES, legendPosition: 'bottom', height: 360, title: 'Conversion pyramid', subtitle: 'Q1 2026', animated: false }, { id: 'c' }),
        probes: [
            { selector: '.origam-chart__pyramid-slice', property: 'stroke', expected: 'rgb(247, 245, 239)' },
            { selector: '.origam-chart__pyramid-slice', property: 'stroke-width', expected: '2px' },
            { selector: '.origam-chart__pyramid-label--inside', property: 'fill', expected: 'rgb(255, 255, 255)' },
            { selector: '.origam-chart__pyramid-label--inside', property: 'font-weight', expected: '500' }
        ]
    },
    {
        name: 'Polar — la variante SANS spec dediee',
        scene: instance('OrigamChartPolar', { type: 'pie', series: FIXTURE_REVENUE_PIE, categories: FIXTURE_COUNTRIES, height: 360, title: 'Revenue by region', subtitle: '2026 fiscal year', legendPosition: 'bottom', showLegend: true, animated: false }, { id: 'c' }),
        // La legende laterale n'existe qu'a `legendPosition: 'right'`; la Variant Design part sur `'bottom'`, d'ou le pilotage de la prop.
        prepare: { legendPosition: 'right' },
        probes: [
            { selector: '.origam-chart__legend--right', property: 'padding-left', expected: '8px' },
            { selector: '.origam-chart-polar__body--with-side-legend', property: 'min-width', expected: '200px' }
        ]
    }
]

const JOURNAL = process.env.CHART_591_JOURNAL

const record = (key: string, value: string) => {
    if (!JOURNAL) return
    mkdirSync(dirname(resolve(JOURNAL)), { recursive: true })
    appendFileSync(resolve(JOURNAL), `${ JSON.stringify({ key, value }) }\n`)
}

for (const kase of CASES) {
    test(`#591 ${ kase.name }`, async ({ page }) => {
        await openBench(page, kase.scene)
        if (kase.prepare) await setProps(page, 'c', kase.prepare)

        for (const probe of kase.probes) {
            const el = page.locator(probe.selector).first()
            await el.waitFor({ state: 'attached', timeout: 30000 })

            // Mesure ET lecture dans le MEME evaluate : pas de mutation ici, donc pas de piege de recalcul — mais on lit le longhand.
            const value = await el.evaluate(
                (node, prop) => getComputedStyle(node as Element).getPropertyValue(prop).trim(),
                probe.property
            )

            record(`${ kase.scene.componentName }|${ probe.selector }|${ probe.property }`, value)
            expect.soft(value, `${ probe.selector } → ${ probe.property }`).toBe(probe.expected)
        }

        if (kase.andThen) await kase.andThen(page)
    })
}

test('#591 — sur la propriete `color`, `currentColor` calcule comme `inherit`', async ({ page }) => {
    await page.setContent(`
        <div id="parent" style="color: rgb(17, 34, 51)">
            <button id="viaInherit" style="color: inherit">a</button>
            <button id="viaCurrent" style="color: currentColor">b</button>
            <button id="viaToken">c</button>
        </div>
        <style>
            :root { --tok: currentColor; }
            #viaToken { color: var(--tok, inherit); }
        </style>
    `)

    const read = (id: string) => page.evaluate(
        (sel) => getComputedStyle(document.querySelector(sel) as Element).color,
        `#${ id }`
    )

    expect(await read('viaInherit')).toBe('rgb(17, 34, 51)')
    expect(await read('viaCurrent')).toBe('rgb(17, 34, 51)')
    expect(await read('viaToken')).toBe('rgb(17, 34, 51)')
})

const RECONCILED_TOKENS: Array<[token: string, expected: string]> = [
    ['--origam-chart__body---min-width', '200px'],
    ['--origam-chart__legend---side-gap', '8px'],
    ['--origam-chart__treemap-label---color', '#ffffff'],
    ['--origam-chart__heatmap---stroke-width', '0.5'],
    ['--origam-chart__gauge-label---font-weight', '700'],
    ['--origam-chart__breadcrumb-back---color', 'currentColor'],
    ['--origam-chart-pictorial__label---font-weight', '600']
]

const assertSheetDeclares = async (page: Page) => {
    const host = page.locator('[data-cy="origam-chart-treemap"]').first()
    await host.waitFor({ state: 'attached', timeout: 30000 })

    const declared = await host.evaluate(
        (node, tokens) => Object.fromEntries((tokens as string[]).map((t) => [
            t,
            getComputedStyle((node as Element).ownerDocument.documentElement).getPropertyValue(t).trim()
        ])),
        RECONCILED_TOKENS.map(([t]) => t)
    )

    for (const [token, expected] of RECONCILED_TOKENS) {
        expect.soft(declared[token], `${ token } doit etre declare par la feuille`).toBe(expected)
    }
}
