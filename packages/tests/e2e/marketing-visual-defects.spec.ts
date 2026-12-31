/**
 * marketing-visual-defects.spec.ts — défauts visuels mesurés dans le navigateur (#2085, #310)
 *
 * ⛔ Vise le build de production du site Nuxt, base semée.
 */

import { expect, test } from '@playwright/test'

import { waitForHydration } from './_support/hydration'
import { requireMarketingDb } from './_support/require-marketing-db'

requireMarketingDb()

for (const width of [390, 768]) {
    test(`/stability à ${ width } px : chaque titre de règle est au-dessus de son texte (#2085)`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 })
        await page.goto('/stability', { waitUntil: 'load' })
        await waitForHydration(page)

        const rules = await page.locator('.stability-rules__item').evaluateAll(items => items.map((item) => {
            const title = item.querySelector('.stability-rules__title')!.getBoundingClientRect()
            const body = item.querySelector('.stability-rules__body')!.getBoundingClientRect()
            const box = item.getBoundingClientRect()
            return { overlaps: title.bottom > body.top, misaligned: title.width < 1 || Math.abs(title.left - body.left) > 1, overflows: body.right > box.right + 1 }
        }))

        expect(rules.length).toBeGreaterThan(0)
        for (const rule of rules) expect(rule).toEqual({ overlaps: false, misaligned: false, overflows: false })
    })
}

test('playground d’une fiche : le sélecteur de mode a un cadre et le choix a son propre fond (#310)', async ({ page }) => {
    await page.goto('/components/btn', { waitUntil: 'load' })
    await waitForHydration(page)
    const group = page.locator('[data-cy="component-playground-mode"]')
    await group.scrollIntoViewIfNeeded()
    await page.locator('[data-cy="component-playground-mode-dark"]').click()
    await page.mouse.move(0, 0)

    const background = (mode: string) => page.locator(`[data-cy="component-playground-mode-${ mode }"]`)
        .evaluate(el => [el, ...el.querySelectorAll('*')].map(n => getComputedStyle(n).backgroundColor + ' ' + getComputedStyle(n).opacity).join('|'))

    await expect(group).not.toHaveCSS('border-top-width', '0px')
    await expect.poll(async () => await background('dark') === await background('light')).toBe(false)
})
