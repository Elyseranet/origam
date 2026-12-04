import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import type { IPlaygroundInstance } from '../../playground/src/interfaces/Scene/playground-instance.interface'

/**
 * Famille Chart (lot C2) — OrigamChart{Bullet,Polar,PolarBar,Sankey,Sunburst,
 * Variwide,Sparkline} + OrigamCardHeader. Migrated from
 * `e2e/chart-family-padding-margin-cascade.spec.ts` (#1727, L1).
 *
 * MESURE, PAS SOUHAIT — canal du theme : la classe utilitaire `.origam--p-4`
 * etait emise mais perdait la cascade contre la regle scopee du composant
 * (0,2,0 contre 0,1,0) ; le fix passe la declaration par defaut sous
 * `:where(&)`. jsdom ne resout jamais `var()` ni ne charge `<style scoped>` :
 * seul un vrai navigateur repond. La classe est posee sur l'element REELLEMENT
 * rendu par Vue (il porte le vrai `[data-v-hash]`), jamais sur un element
 * fabrique — et ici dans le document de premier niveau, plus dans l'iframe
 * `__sandbox` d'Histoire.
 *
 * Valeur ABSOLUE (16px = `var(--origam-space---4)`), pas un simple ecart.
 */
const FIXTURE_SALES_CATEGORIES = ['Revenue', 'Profit Margin', 'Customer Satisfaction']
const FIXTURE_SALES = [
    {
        name: 'Revenue',
        data: [{ value: 420, target: 500, ranges: [{ to: 200 }, { to: 350 }, { to: 600 }] }]
    },
    {
        name: 'Profit Margin',
        data: [{ value: 28, target: 35, ranges: [{ to: 15 }, { to: 25 }, { to: 40 }] }]
    },
    {
        name: 'Customer Satisfaction',
        data: [{ value: 4.3, target: 4.5, ranges: [{ to: 3 }, { to: 4 }, { to: 5 }] }]
    }
]
const FIXTURE_COUNTRIES = ['US', 'France', 'Germany', 'Japan', 'Brazil']
const FIXTURE_REVENUE_PIE = [
    { name: 'Revenue', data: [120, 80, 60, 45, 25] }
]
const FIXTURE_WEEKLY_CATEGORIES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const FIXTURE_WEEKLY = [
    { name: 'Activity (hrs)', data: [8, 9, 7, 8, 10, 4, 3] }
]
const FIXTURE_WEB_FUNNEL = [
    {
        name: 'Web funnel',
        data: [
            { from: 'Home',      to: 'Catalogue', value: 100 },
            { from: 'Catalogue', to: 'Cart',      value: 40 },
            { from: 'Catalogue', to: 'Exit',      value: 60 },
            { from: 'Cart',      to: 'Checkout',  value: 25 },
            { from: 'Cart',      to: 'Exit',      value: 15 },
            { from: 'Checkout',  to: 'Success',   value: 20 },
            { from: 'Checkout',  to: 'Failure',   value: 5 }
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
const GDP_POP_DATA = [
    { category: 'US', value: 23, width: 331 },
    { category: 'China', value: 18, width: 1411 },
    { category: 'Germany', value: 4.2, width: 83 },
    { category: 'Japan', value: 4.9, width: 125 },
    { category: 'India', value: 3.5, width: 1393 },
    { category: 'UK', value: 3.1, width: 67 }
]
const FIXTURE_GDP_POP = [
    { name: 'GDP × Population', data: GDP_POP_DATA }
]
const FIXTURE_SPARK_SALES = [
    { name: 'Monthly sales', data: [18, 22, 19, 25, 32, 28, 33, 30, 36, 39, 42, 45] }
]

const SCALE_4_PX = '16px'

/** The scene of each Variant « Design », as the Histoire story's init-state builds it. */
const CHART_CASES: Array<[name: string, scene: IPlaygroundInstance, dataCy: string]> = [
    ['OrigamChartBullet', instance('OrigamChartBullet', { series: FIXTURE_SALES, categories: FIXTURE_SALES_CATEGORIES, barColor: 'primary', targetColor: 'danger', rangeColors: ['danger', 'warning', 'success'], orientation: 'horizontal', barThickness: 0.45 }), 'origam-chart-bullet'],
    ['OrigamChartPolar', instance('OrigamChartPolar', { type: 'pie', series: FIXTURE_REVENUE_PIE, categories: FIXTURE_COUNTRIES, height: 360, title: 'Revenue by region', subtitle: '2026 fiscal year', legendPosition: 'bottom', showLegend: true }), 'origam-chart-polar'],
    ['OrigamChartPolarBar', instance('OrigamChartPolarBar', { series: FIXTURE_WEEKLY, categories: FIXTURE_WEEKLY_CATEGORIES, title: 'Hours of activity', subtitle: 'By day of week' }), 'origam-chart-polar-bar'],
    ['OrigamChartSankey', instance('OrigamChartSankey', { series: FIXTURE_WEB_FUNNEL }), 'origam-chart-sankey'],
    ['OrigamChartSunburst', instance('OrigamChartSunburst', { series: FIXTURE_BUDGET_SERIES, height: 380 }), 'origam-chart-sunburst'],
    ['OrigamChartVariwide', instance('OrigamChartVariwide', { series: FIXTURE_GDP_POP }), 'origam-chart-variwide']
]

test.describe('famille Chart (lot C2) — padding="4" peint 16px (cascade :where)', () => {
    for (const [name, scene, dataCy] of CHART_CASES) {
        test(`${ name } : .origam--p-4 gagne la cascade sur la regle scopee du composant`, async ({ page }) => {
            await openBench(page, scene)
            const host = page.locator(`[data-cy="${ dataCy }"]`).first()
            await expect(host).toBeVisible({ timeout: 8000 })

            const before = await host.evaluate((el) => getComputedStyle(el).paddingTop)
            const painted = await host.evaluate((el) => {
                el.classList.add('origam--p-4')

                return getComputedStyle(el).paddingTop
            })

            // Contre-epreuve : le defaut EXISTE avant l'ajout de la classe.
            expect(before).not.toBe(SCALE_4_PX)
            expect(painted).toBe(SCALE_4_PX)
        })
    }

    // Bullet/Sankey/Variwide ne destructuraient meme pas `marginClasses` avant ce lot : le canal classe lui-meme etait mort.
    for (const [name, scene, dataCy] of CHART_CASES) {
        test(`${ name } : .origam--m-4 gagne la cascade`, async ({ page }) => {
            await openBench(page, scene)
            const host = page.locator(`[data-cy="${ dataCy }"]`).first()
            await expect(host).toBeVisible({ timeout: 8000 })

            const painted = await host.evaluate((el) => {
                el.classList.add('origam--m-4')

                return getComputedStyle(el).marginTop
            })

            expect(painted).toBe(SCALE_4_PX)
        })
    }
})

// OrigamChartSparkline : `.origam-chart-sparkline` posait `margin: 0; padding: 0;` en dur sur sa regle scopee.
test.describe('OrigamChartSparkline (lot C2) — padding="4"/margin="4" peignent 16px (cascade :where)', () => {
    const SPARKLINE = instance('OrigamChartSparkline', { type: 'line', series: FIXTURE_SPARK_SALES, color: 'primary', lineWidth: 1.5, showLast: true, markerSize: 2.5, showTooltip: false, animated: false })

    test('.origam--p-4 gagne la cascade sur la regle scopee `margin: 0; padding: 0;`', async ({ page }) => {
        await openBench(page, SPARKLINE)
        const host = page.locator('[data-cy="origam-chart-sparkline"]').first()
        await expect(host).toBeVisible({ timeout: 8000 })

        const before = await host.evaluate((el) => getComputedStyle(el).paddingTop)
        const painted = await host.evaluate((el) => {
            el.classList.add('origam--p-4')

            return getComputedStyle(el).paddingTop
        })

        expect(before).not.toBe(SCALE_4_PX)
        expect(painted).toBe(SCALE_4_PX)
    })

    test('.origam--m-4 gagne la cascade sur la regle scopee `margin: 0; padding: 0;`', async ({ page }) => {
        await openBench(page, SPARKLINE)
        const host = page.locator('[data-cy="origam-chart-sparkline"]').first()
        await expect(host).toBeVisible({ timeout: 8000 })

        const before = await host.evaluate((el) => getComputedStyle(el).marginTop)
        const painted = await host.evaluate((el) => {
            el.classList.add('origam--m-4')

            return getComputedStyle(el).marginTop
        })

        expect(before).not.toBe(SCALE_4_PX)
        expect(painted).toBe(SCALE_4_PX)
    })
})

test.describe('OrigamCardHeader (lot C2) — padding="4"/margin="4" peignent 16px (cascade :where)', () => {
    /** Variant « Design » : the header sits inside an `OrigamCard`. */
    const CARD_HEADER = instance('OrigamCard', { style: 'max-width: 400px; margin: 24px auto;' }, {
        id: 'card',
        children: { default: [instance('OrigamCardHeader', { title: 'Card Title', subtitle: 'Card Subtitle', border: false }, { id: 'header' })] }
    })

    test('.origam--p-4 gagne la cascade sur les 4 longhand padding-* scopes', async ({ page }) => {
        await openBench(page, CARD_HEADER)
        const host = page.locator('.origam-card-header').first()
        await expect(host).toBeVisible({ timeout: 8000 })

        const painted = await host.evaluate((el) => {
            el.classList.add('origam--p-4')

            return getComputedStyle(el).paddingTop
        })

        expect(painted).toBe(SCALE_4_PX)
    })

    test('.origam--m-4 gagne la cascade sur les 4 longhand margin-* scopes', async ({ page }) => {
        await openBench(page, CARD_HEADER)
        const host = page.locator('.origam-card-header').first()
        await expect(host).toBeVisible({ timeout: 8000 })

        const painted = await host.evaluate((el) => {
            el.classList.add('origam--m-4')

            return getComputedStyle(el).marginTop
        })

        expect(painted).toBe(SCALE_4_PX)
    })
})
