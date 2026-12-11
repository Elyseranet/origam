import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import { h, n } from './_support/data-layout-scene'

/**
 * #578 — a theme (`theme.components`, stood in for by `OrigamDefaultsProvider`, which feeds the same
 * `defaults` ref, cf. parent-child-theme-props.spec.ts) reaches the two surfaces of `OrigamMediaController`
 * that used to ignore it: the scrubber (colour fixed by a CSS var the controller sets) and the config menu.
 * The controller wires NO design prop on either child, so the theme rank is the one that applies.
 */
const withTheme = (defaults: Record<string, Record<string, unknown>>) =>
    n('OrigamDefaultsProvider', { defaults }, [
        instance('test:MediaControllerDefault'),
        // reference swatch: the colour a `success` token paints, read from the same document
        h('div', { class: 'origam--bg-success', 'data-cy': 'ref-success', style: 'width:8px;height:8px' })
    ])

const progressBg = (page: import('@playwright/test').Page) =>
    page.locator('.origam-media-scrubber__progress').first().evaluate(el => getComputedStyle(el).backgroundColor)

test.describe('#578 — MediaController atteignable par le thème', () => {
    test('scrubber : color du thème peint la progression et la poignée', async ({ page }) => {
        await openBench(page, withTheme({}))
        const before = await progressBg(page)
        await openBench(page, withTheme({ 'origam-media-scrubber': { color: 'success' } }))
        const ref = await page.locator('[data-cy="ref-success"]').evaluate(el => getComputedStyle(el).backgroundColor)
        expect(await progressBg(page)).toBe(ref)
        expect(await page.locator('.origam-media-scrubber__thumb').first().evaluate(el => getComputedStyle(el).backgroundColor)).toBe(ref)
        expect(before).not.toBe(ref)
    })

    test('menu de configuration : bgColor du thème peint la surface du menu ouvert', async ({ page }) => {
        const surfaceBg = async (defaults: Record<string, Record<string, unknown>>) => {
            await openBench(page, withTheme(defaults))
            await page.locator('[data-cy="origam-media-controller-config-btn"]').first().click()
            const surface = page.locator('.origam-menu__content').first()
            await expect(surface).toBeVisible()
            return surface.evaluate(el => getComputedStyle(el).backgroundColor)
        }
        const base = await surfaceBg({})
        const themed = await surfaceBg({ 'origam-menu': { bgColor: 'success' } })
        const ref = await page.locator('[data-cy="ref-success"]').evaluate(el => getComputedStyle(el).backgroundColor)
        expect(base).not.toBe(ref)
        expect(themed).toBe(ref)
    })
})
