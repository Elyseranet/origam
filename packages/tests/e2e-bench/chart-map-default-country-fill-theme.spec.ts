import { expect, test } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChartMap — `defaultCountryFill` theme reachability (#411). Migrated
 * from `e2e/chart-map-default-country-fill-theme.spec.ts` (#1727, L1): the
 * no-data country fill must REPAINT when driven with a `TIntent` name instead
 * of being dropped as invalid CSS. `fillHstText('No-Data Fill')` becomes
 * `setProps` on the mounted instance; real Chromium resolves `var(--origam-…)`
 * (the jsdom trap of CLAUDE.md does not apply).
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

test.describe('OrigamChartMap — defaultCountryFill repaints under a themed intent (#411)', () => {
    test('fill colour changes when defaultCountryFill switches between two intents, and each resolves to its own token', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        // FIXTURE_GDP names only ~20 countries, so the last rendered path is a dataless one.
        const country = sandbox.locator('[data-cy^="origam-chart-map-country-"]').last()
        await expect(country).toBeVisible({ timeout: 10000 })

        const defaultFill = await country.evaluate((el) => getComputedStyle(el).fill)
        expect(defaultFill).not.toBe('') // a real paint, not an invalid/dropped declaration
        expect(defaultFill).not.toBe('none')

        await setProps(page, 'map', { defaultCountryFill: 'danger' })
        await expect.poll(() => country.evaluate((el) => getComputedStyle(el).fill), { timeout: 6000 }).not.toBe(defaultFill)

        const dangerFill = await country.evaluate((el) => getComputedStyle(el).fill)
        const dangerExpected = await page.evaluate(() => {
            const probe = document.createElement('div')
            document.body.appendChild(probe)
            probe.style.color = 'var(--origam-color__feedback--danger---bg)'
            const value = getComputedStyle(probe).color
            probe.remove()
            return value
        })

        expect(dangerFill).not.toBe('') // the prior bug rendered NO fill at all
        expect(dangerFill).not.toBe(defaultFill)
        expect(dangerFill).toBe(dangerExpected)
    })

    test('an explicit custom CSS colour still overrides the theme/default path unchanged', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const country = sandbox.locator('[data-cy^="origam-chart-map-country-"]').last()
        await expect(country).toBeVisible({ timeout: 10000 })

        await setProps(page, 'map', { defaultCountryFill: 'rgb(40, 50, 60)' })
        await expect.poll(() => country.evaluate((el) => getComputedStyle(el).fill), { timeout: 6000 }).toBe('rgb(40, 50, 60)')
    })
})
