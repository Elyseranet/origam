import { expect, test, type Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * #1522 — thin data marks painted with `accent` take the `indicator` role
 * (sun-800 on light paper, the sun itself on dark) and reach 3:1 on the
 * default and raised surfaces. The other intents keep their `bg` rung.
 */

const SUN = 'rgb(255, 197, 41)'
const INDICATOR = { light: 'rgb(152, 116, 40)', dark: SUN } as const
const LABEL = { light: 'rgb(10, 10, 10)', dark: 'rgb(27, 17, 39)' } as const
const MODES = ['light', 'dark'] as const

type TMode = typeof MODES[number]

interface ICase {
    id: string
    component: string
    props: (color: string) => Record<string, unknown>
    /** Labels drawn on the marks. */
    label?: string
}

const series = (color: string, data: unknown[]) => [{ name: 'a', color, data }]
const XY = [12, 30, 18, 42]
const CATEGORIES = ['A', 'B', 'C', 'D']
const NAMED = [{ name: 'A', value: 40 }, { name: 'B', value: 30 }, { name: 'C', value: 20 }]
const chart = (color: string, data: unknown[], extra: Record<string, unknown> = {}) =>
    ({ series: series(color, data), colorScheme: [color], height: 320, width: 480, animated: false, ...extra })

const CASES: ICase[] = [
    { id: 'slider', component: 'OrigamSliderField', props: (color) => ({ color, modelValue: 40 }) },
    { id: 'slider-track', component: 'OrigamSliderField', props: (color) => ({ color, bgColor: color, modelValue: 40 }) },
    { id: 'timeline', component: 'OrigamTimeline', props: (intent) => ({ items: [{ title: 'A', intent, icon: 'mdi-star' }] }) },
    { id: 'gauge', component: 'OrigamChartGauge', props: (color) => chart(color, [50]) },
    { id: 'line', component: 'OrigamChartCartesian', props: (color) => chart(color, XY, { categories: CATEGORIES, type: 'line' }) },
    { id: 'bar', component: 'OrigamChartCartesian', props: (color) => chart(color, XY, { categories: CATEGORIES, type: 'column' }) },
    { id: 'radar', component: 'OrigamChartRadar', props: (color) => chart(color, XY, { categories: CATEGORIES }) },
    { id: 'polar', component: 'OrigamChartPolar', props: (color) => chart(color, NAMED, { categories: CATEGORIES }) },
    { id: 'sparkline', component: 'OrigamChartSparkline', props: (color) => ({ series: series(color, XY), color, width: 200, height: 48, showMarkers: true }) },
    { id: 'box-plot', component: 'OrigamChartBoxPlot', props: (color) => chart(color, [{ category: 'A', min: 1, q1: 2, median: 3, q3: 4, max: 5, outliers: [8] }]) },
    { id: 'bullet', component: 'OrigamChartBullet', props: (color) => chart(color, [{ value: 40, target: 50, ranges: [{ to: 60 }] }], { barColor: color, targetColor: color }) },
    { id: 'candlestick', component: 'OrigamChartCandlestick', props: (color) => chart(color, [{ x: 'A', open: 1, high: 5, low: 0, close: 4 }], { bullishColor: color, bearishColor: color }) },
    { id: 'pareto', component: 'OrigamChartPareto', props: (color) => chart(color, [{ category: 'A', value: 8 }, { category: 'B', value: 4 }], { barColor: color, lineColor: color }) },
    { id: 'pictorial', component: 'OrigamChartPictorial', props: (color) => chart(color, [8, 4], { categories: ['A', 'B'] }) },
    { id: 'streamgraph', component: 'OrigamChartStreamgraph', props: (color) => chart(color, XY, { categories: CATEGORIES }) },
    { id: 'variwide', component: 'OrigamChartVariwide', props: (color) => chart(color, [{ category: 'A', value: 3, width: 5 }]) },
    { id: 'sankey', component: 'OrigamChartSankey', props: (color) => chart(color, [{ from: 'A', to: 'B', value: 5 }]) },
    { id: 'word-cloud', component: 'OrigamChartWordCloud', props: (color) => chart(color, [{ text: 'Accent', value: 10 }]) },
    { id: 'map', component: 'OrigamChartMap', props: (color) => chart(color, [{ code: 'US', value: 1 }, { code: 'FR', value: 2 }], { colorRange: [color, color] }) },
    { id: 'heatmap', component: 'OrigamChartHeatmap', props: (color) => chart(color, [{ x: 'A', y: 'B', value: 1 }], { colorRange: [color, color] }) },
    { id: 'treemap', component: 'OrigamChartTreemap', props: (color) => chart(color, NAMED), label: '.origam-chart__treemap-label' },
    { id: 'honeycomb', component: 'OrigamChartHoneycomb', props: (color) => chart(color, [{ label: 'A', value: 1 }]), label: '.origam-chart__honeycomb-label' },
    { id: 'pyramid', component: 'OrigamChartPyramid', props: (color) => chart(color, [100, 60], { categories: ['A', 'B'], labelPlacement: 'inside' }), label: '.origam-chart__pyramid-label--inside' },
    { id: 'sunburst', component: 'OrigamChartSunburst', props: (color) => chart(color, [{ name: 'A', value: 5 }, { name: 'B', value: 5 }]), label: '.origam-chart__sunburst-label' },
    { id: 'polar-bar', component: 'OrigamChartPolarBar', props: (color) => chart(color, [8, 9], { categories: ['A', 'B'], showValue: true }), label: '.origam-chart__polar-bar-value-label' }
]

const open = async (page: Page, c: ICase, mode: TMode, color: string) => {
    await openBench(page, instance(c.component, c.props(color)))
    await page.addStyleTag({ content: '*, *::before, *::after { transition: none !important; animation: none !important; }' })
    if (mode === 'dark') await page.evaluate(() => {
        document.documentElement.removeAttribute('data-theme')
        document.documentElement.setAttribute('data-mode', 'dark')
    })
    await page.waitForTimeout(300)
}

/** Every colour painted by the component, plus the reference rungs and surfaces of the page. */
const paints = (page: Page, component: string, label?: string) => page.evaluate(([kind, labelSelector]) => {
    const root = document.querySelector(`[class*="origam-${kind}"]`)!.closest('body')!
    const painted = new Set<string>()
    for (const el of root.querySelectorAll<HTMLElement>('[class*="origam-"], [class*="origam-"] *')) {
        if (el.closest('text') || el instanceof SVGDefsElement) continue
        const s = getComputedStyle(el)
        if (el instanceof SVGElement) {
            if (s.fill !== 'none') painted.add(s.fill)
            if (s.stroke !== 'none') painted.add(s.stroke)
            if (el instanceof SVGStopElement) painted.add(s.stopColor)
        } else {
            painted.add(s.backgroundColor)
        }
    }
    const resolve = (name: string) => {
        const probe = document.body.appendChild(document.createElement('i'))
        probe.style.color = `var(${name})`
        const value = getComputedStyle(probe).color
        probe.remove()
        return value
    }
    const lum = (s: string) => {
        const [x, y, z] = (s.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number).map((v) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : (((v / 255) + 0.055) / 1.055) ** 2.4))
        return 0.2126 * x + 0.7152 * y + 0.0722 * z
    }
    const ratio = (a: string, b: string) => Math.round(((Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05)) * 100) / 100
    const surfaces = ['default', 'raised'].map((k) => resolve(`--origam-color__surface---${k}`))
    const words = document.querySelector('.origam-chart__word-cloud-word, [class*="word-cloud"] text')
    const icon = document.querySelector('.origam-timeline-item__dot .origam-icon')
    return {
        painted: [...painted],
        words: words ? getComputedStyle(words).fill : '',
        icon: icon ? getComputedStyle(icon).color : '',
        labels: labelSelector ? [...document.querySelectorAll(labelSelector)].map((el) => getComputedStyle(el).fill) : [],
        primary: resolve('--origam-color__action--primary---bg'),
        warning: resolve('--origam-color__feedback--warning---bg'),
        onSurfaces: surfaces.map((surface) => ratio(resolve('--origam-color__action--accent---indicator'), surface))
    }
}, [component.replace('Origam', '').replace(/^Chart.*/, 'chart').replace('SliderField', 'slider').toLowerCase(), label ?? ''])

for (const mode of MODES) {
    test.describe(`#1522 — indicators, ${mode}`, () => {
        for (const c of CASES) {
            test(`${c.id} takes the accent indicator`, async ({ page }) => {
                await open(page, c, mode, 'accent')
                const got = await paints(page, c.component, c.label)
                console.log(`${mode} ${c.id} surfaces=${got.onSurfaces.join('/')} labels=${got.labels[0] ?? '-'}`)

                if (c.id === 'word-cloud') {
                    expect(got.words).toBe(mode === 'light' ? 'rgb(118, 89, 40)' : SUN)
                    return
                }
                expect(got.painted).toContain(INDICATOR[mode])
                if (mode === 'light') expect(got.painted).not.toContain(SUN)
                for (const r of got.onSurfaces) expect(r).toBeGreaterThanOrEqual(3)
                if (c.label) {
                    expect(got.labels.length).toBeGreaterThan(0)
                    for (const fill of got.labels) expect(fill).toBe(LABEL[mode])
                }
                if (c.id === 'timeline') expect(got.icon).toBe(LABEL[mode])
            })

            for (const intent of ['primary', 'warning'] as const) {
                test(`${c.id} leaves ${intent} on its bg rung`, async ({ page }) => {
                    await open(page, c, mode, intent)
                    const got = await paints(page, c.component, c.label)
                    expect(got.painted).not.toContain(INDICATOR.light)
                    if (c.label) for (const fill of got.labels) expect(fill).toContain('255, 255, 255')
                })
            }
        }
    })
}
