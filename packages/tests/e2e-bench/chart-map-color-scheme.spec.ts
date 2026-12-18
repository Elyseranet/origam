import { expect, test } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * #1766 — OrigamChartMap reads `colorScheme` (gradient endpoints), an explicit
 * `colorRange` wins over it, and the no-data fill follows the text colour
 * instead of a hardcoded rgba().
 */
const BASE = instance('OrigamChartMap', {
    mode: 'choropleth', series: [{ name: 'S', data: [{ code: 'US', value: 2, name: 'US' }, { code: 'FR', value: 1, name: 'FR' }] }],
    animated: false, height: '400px'
}, { id: 'map' })
const STOPS = '#origam-map-legend-gradient stop'

test.describe('OrigamChartMap — colorScheme (#1766)', () => {
    test('colorScheme drives the gradient, explicit colorRange wins', async ({ page }) => {
        const sandbox = await openBench(page, BASE)
        const stops = sandbox.locator(STOPS)
        await expect(stops).toHaveCount(2)
        const before = await stops.first().getAttribute('style')
        expect(before).not.toContain('success')

        await setProps(page, 'map', { colorScheme: ['success', 'warning'] })
        await expect(stops.first()).toHaveAttribute('style', /success/)
        await expect(stops.last()).toHaveAttribute('style', /warning/)

        await setProps(page, 'map', { colorRange: ['primary', 'danger'] })
        await expect(stops.first()).toHaveAttribute('style', /action--primary/)
    })

    test('default no-data fill is theme-driven (currentColor), not a fixed rgba', async ({ page }) => {
        const sandbox = await openBench(page, BASE)
        const country = sandbox.locator('[data-cy^="origam-chart-map-country-"]').last()
        await expect(country).toBeVisible({ timeout: 10000 })
        expect(await country.getAttribute('style')).toMatch(/color-mix\(in srgb, currentcolor/i)
    })
})
