/**
 * marketing-types-hydration.spec.ts — pas d'ecart d'hydratation sur /types/always (#1634)
 *
 * ⛔ Vise le site Nuxt servi (build de production), jamais Histoire. Lit la base.
 *
 * Releve a l'origine : `/types/always` declenchait un hydration mismatch sur la liste « Used by ».
 * Contrat : aucun message de console mentionnant l'hydratation, ni erreur de page, en clair et en sombre.
 */

import { expect, test } from '@playwright/test'

import { requireMarketingDb } from './_support/require-marketing-db'

requireMarketingDb()

for (const mode of ['light', 'dark'] as const) {
    test(`/types/always — ${ mode } : aucun avertissement d'hydratation`, async ({ page }) => {
        test.setTimeout(90_000)
        const baseURL = test.info().project.use.baseURL!
        await page.context().addCookies([{ name: 'origam-mode', value: mode, url: baseURL }])

        const messages: string[] = []
        page.on('console', msg => {
            if (msg.type() === 'warning' || msg.type() === 'error') messages.push(msg.text())
        })
        page.on('pageerror', err => messages.push(err.message))

        await page.goto('/types/always', { waitUntil: 'load' })
        await expect(page.locator('[data-cy="type-used-by-grid"]')).toBeAttached({ timeout: 30_000 })
        await page.waitForTimeout(3000)

        expect(messages.filter(m => /hydrat|mismatch/i.test(m))).toEqual([])
    })
}

/*
 * Le build de production ne journalise PAS les ecarts d'hydratation (Vue retire ses avertissements) : le test
 * ci-dessus ne les voit que sur `nuxt dev`. Celui-ci est valable sur le build servi : la liste « Used by » du HTML
 * rendu par le serveur doit etre celle de la page hydratee.
 */
test('/types/always — la liste « Used by » rendue par le serveur est celle de la page hydratee', async ({ page }) => {
    test.setTimeout(90_000)
    const text = (html: string) => (html.match(/<ul[^>]*type-used-by-grid[^>]*>[\s\S]*?<\/ul>/)?.[0] ?? '')
        .replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()

    const ssr = text(await (await page.request.get('/types/always')).text())
    expect(ssr.length).toBeGreaterThan(0)

    await page.goto('/types/always', { waitUntil: 'load' })
    await expect(page.locator('[data-cy="type-used-by-grid"]')).toBeAttached({ timeout: 30_000 })
    await page.waitForTimeout(3000)
    const hydrated = (await page.locator('[data-cy="type-used-by-grid"]').innerText()).replace(/\s+/g, ' ').trim()

    expect(hydrated).toBe(ssr)
})
