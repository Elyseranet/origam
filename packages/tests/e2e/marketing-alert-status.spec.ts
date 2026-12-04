import { expect, test } from '@playwright/test'

import { requireMarketingDb } from './_support/require-marketing-db'

/**
 * #1655 — le statut d'un Alert du site passe par `status`, jamais par `color` (qui peint le texte)
 * ni par une prop inexistante (`type`).
 *
 *   1. Fiche /components/alert : success, error, warning et info portent leur classe de statut,
 *      et aucune démo ne porte `origam--color-primary` (la démo « Dismissable » le portait).
 *   2. /theming : une erreur d'import rend un Alert `error`, pas le gris neutre de `type="danger"`.
 */
requireMarketingDb()

for (const mode of ['light', 'dark'] as const) {
    test(`fiche Alert : un statut par démo, aucun color=primary — ${mode} (#1655)`, async ({ page, context, baseURL }) => {
        await context.addCookies([{ name: 'origam-mode', value: mode, url: baseURL! }])
        await page.goto('/components/alert', { waitUntil: 'load' })
        await expect(page.locator('.origam-alert').first()).toBeVisible({ timeout: 30_000 })

        const alerts = await page.locator('.origam-alert').evaluateAll(els => els.map(el => ({
            title: el.querySelector('.origam-alert__title')?.textContent?.trim() ?? '',
            status: ['success', 'error', 'warning', 'info'].find(s => el.classList.contains(`origam-alert--${s}`)) ?? null,
            colored: el.classList.contains('origam--color-primary')
        })))

        const byTitle = Object.fromEntries(alerts.filter(a => a.title).map(a => [a.title, a.status]))
        expect(byTitle).toMatchObject({ Success: 'success', Error: 'error', Warning: 'warning', Info: 'info', Dismissable: 'info' })
        expect(alerts.filter(a => a.colored)).toEqual([])
    })
}

test('/theming : une erreur d\'import rend un Alert de statut error (#1655)', async ({ page }) => {
    await page.goto('/theming', { waitUntil: 'load' })
    // Un clic posé avant la fin de l'hydratation est perdu (#889).
    await page.waitForFunction(() => (document.querySelector('#__nuxt') as unknown as { __vue_app__?: { config: { globalProperties: { $nuxt?: { isHydrating?: boolean } } } } } | null)?.__vue_app__?.config.globalProperties.$nuxt?.isHydrating === false)
    await page.locator('[data-cy="theming-import-toggle"]').click()
    await expect(page.locator('[data-cy="theming-import-dialog"]')).toBeVisible()

    await page.locator('[data-cy="theming-import-text"] textarea').fill('{ not a theme')
    await page.locator('[data-cy="theming-import-btn"]').click()

    await expect(page.locator('[data-cy="theming-import-error"]')).toHaveClass(/origam-alert--error/)
})
