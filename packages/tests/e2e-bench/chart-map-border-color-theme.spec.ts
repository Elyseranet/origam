import { expect, test } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChartMap — `borderColor` theme reachability (#411). Migrated from
 * `e2e/chart-map-border-color-theme.spec.ts` (#1727, L1).
 *
 * Real-browser proof that the country-outline stroke REPAINTS when
 * `borderColor` is driven with a `TIntent` name (the shape a theme's
 * `components['origam-chart-map']` block supplies). Before the fix the value
 * went to `stroke` verbatim and the outline vanished. `fillHstText('Border
 * Color (stroke)')` becomes `setProps` on the mounted instance.
 */
const GDP_DATA = [
    { code: 'US', value: 27.4, name: 'United States' },
    { code: 'CN', value: 17.7, name: 'China' },
    { code: 'DE', value: 4.4, name: 'Germany' },
    { code: 'JP', value: 4.2, name: 'Japan' },
    { code: 'IN', value: 3.7, name: 'India' },
    { code: 'GB', value: 3.1, name: 'United Kingdom' },
    { code: 'FR', value: 2.9, name: 'France' },
    { code: 'IT', value: 2.1, name: 'Italy' },
    { code: 'CA', value: 2.1, name: 'Canada' },
    { code: 'BR', value: 2.1, name: 'Brazil' },
    { code: 'RU', value: 1.9, name: 'Russia' },
    { code: 'KR', value: 1.7, name: 'South Korea' },
    { code: 'AU', value: 1.7, name: 'Australia' },
    { code: 'ES', value: 1.6, name: 'Spain' },
    { code: 'MX', value: 1.4, name: 'Mexico' },
    { code: 'ID', value: 1.4, name: 'Indonesia' },
    { code: 'TR', value: 1.1, name: 'Turkey' },
    { code: 'NL', value: 1.1, name: 'Netherlands' },
    { code: 'AR', value: 0.6, name: 'Argentina' },
    { code: 'ZA', value: 0.4, name: 'South Africa' }
]
const FIXTURE_GDP = [
    { name: 'GDP (trillions USD)', data: GDP_DATA }
]

/** Variant « Design » (its init-state). */
const DESIGN = instance('OrigamChartMap', {
    mode: 'choropleth', series: FIXTURE_GDP, colorRange: ['info', 'danger'], defaultCountryFill: 'rgba(0,0,0,0.08)',
    borderColor: 'neutral', lineColor: 'primary', nodeRadius: 4, routeCurvature: 0.3,
    title: 'World Map', subtitle: 'Origam Design System', height: '400px'
}, { id: 'map' })

test.describe('OrigamChartMap — borderColor repaints under a themed intent (#411)', () => {
    test('stroke colour changes when borderColor switches between two intents, and each resolves to its own token', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const country = sandbox.locator('[data-cy^="origam-chart-map-country-"]').first()
        await expect(country).toBeVisible({ timeout: 10000 })

        // Default state ('neutral' intent)
        const neutralStroke = await country.evaluate((el) => getComputedStyle(el).stroke)
        const neutralExpected = await country.evaluate(() =>
            getComputedStyle(document.documentElement).getPropertyValue('--origam-color__action--secondary---bg').trim()
        )
        expect(neutralStroke).not.toBe('') // a real paint, not an invalid/dropped declaration
        expect(neutralStroke).not.toBe('none')

        await setProps(page, 'map', { borderColor: 'danger' })
        await expect.poll(() => country.evaluate((el) => getComputedStyle(el).stroke), { timeout: 6000 }).not.toBe(neutralStroke)

        const dangerStroke = await country.evaluate((el) => getComputedStyle(el).stroke)
        const dangerExpected = await country.evaluate(() =>
            getComputedStyle(document.documentElement).getPropertyValue('--origam-color__feedback--danger---bg').trim()
        )

        expect(dangerStroke).not.toBe('') // the prior bug rendered NO stroke at all
        expect(dangerStroke).not.toBe(neutralStroke)

        // Cross-check both rungs against the token they resolve to, via a fresh element carrying the literal expression.
        const [ neutralAsRgb, dangerAsRgb ] = await page.evaluate(({ neutralVar, dangerVar }) => {
            const probe = document.createElement('div')
            document.body.appendChild(probe)
            probe.style.color = `var(${ neutralVar })`
            const a = getComputedStyle(probe).color
            probe.style.color = `var(${ dangerVar })`
            const b = getComputedStyle(probe).color
            probe.remove()
            return [ a, b ]
        }, { neutralVar: '--origam-color__action--secondary---bg', dangerVar: '--origam-color__feedback--danger---bg' })

        expect(neutralStroke).toBe(neutralAsRgb)
        expect(dangerStroke).toBe(dangerAsRgb)
        expect(neutralExpected).not.toBe(dangerExpected)
    })

    test('an explicit custom CSS colour still overrides the theme/default path unchanged', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const country = sandbox.locator('[data-cy^="origam-chart-map-country-"]').first()
        await expect(country).toBeVisible({ timeout: 10000 })

        await setProps(page, 'map', { borderColor: 'rgb(10, 20, 30)' })
        await expect.poll(() => country.evaluate((el) => getComputedStyle(el).stroke), { timeout: 6000 }).toBe('rgb(10, 20, 30)')
    })
})
