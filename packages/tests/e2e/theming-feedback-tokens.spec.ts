/**
 * theming-feedback-tokens.spec.ts
 *
 * TIER 2 — Runtime: navigate to /theming, wait for the <client-only> canvas to
 *   hydrate, apply a preset, and read the inline CSS vars.
 *   Covers: preset -> Vue reactivity -> DOM :style.
 *
 * ⛔ Le « Tier 1 » qui vivait ici a DÉMÉNAGÉ sous #267, vers
 *   `packages/tests/TU/marketing/brand-feedback-tokens.spec.ts`.
 *
 *   Il lisait en texte le fichier généré `theme-builder-brand-presets.const.ts`
 *   pour y vérifier les `--origam-color__feedback--*---bg`. Ce fichier était du
 *   code mort (mesuré : le vider ou le régénérer laissait l'état du builder
 *   identique à l'octet près) et a été supprimé avec son générateur.
 *
 *   Retargeté sur les objets `IOrigamTheme`, ce contrôle ne touche plus ni
 *   navigateur, ni serveur, ni base : c'est un test statique, et il appartient
 *   donc à la suite unitaire — qui, elle, tourne en CI. Le garder ici l'aurait
 *   laissé hors CI, puisque ce fichier exige une base (`requireMarketingDb`)
 *   qu'aucun job de `ci.yml` ne provisionne.
 */

import { test, expect } from '@playwright/test'
import { waitForHydration } from './_support/hydration'
import { requireMarketingDb } from './_support/require-marketing-db'


// ── Tier 2 — Runtime ─

test.describe('Tier 2 — Runtime: preset canvas inline CSS vars', () => {
    // #835 — ce bloc navigue vers /theming avec des presets réels, il lui faut
    // donc la base. Le contrôle statique équivalent (aucune page, aucune base)
    // vit désormais dans TU/marketing/brand-feedback-tokens.spec.ts (#267).
    // Voir marketing-theme-builder.spec.ts pour le contexte complet.
    requireMarketingDb()

    test('apple preset: canvas receives --origam-color__feedback--success---bg = #28cd41', async ({ page }) => {
        await page.goto('/theming')
        await waitForHydration(page)

        // The <client-only> wrapper renders the canvas only after JS hydration. A canvas that never
        // appears is a failure, not a skip (#1929).
        const canvas = page.locator('[data-cy="theming-canvas-light"]')
        await canvas.waitFor({ state: 'attached', timeout: 10000 })

        // Same opening gesture as marketing-brand-presets.spec.ts: a real click on the select root.
        await page.locator('[data-cy="theming-preset"]').click()
        const apple = page.locator('[role="option"]').filter({ hasText: 'Apple' }).first()
        await apple.waitFor({ state: 'visible', timeout: 3000 })
        await apple.click()

        await expect.poll(() => canvas.evaluate((el) =>
            getComputedStyle(el).getPropertyValue('--origam-color__feedback--success---bg').trim().toLowerCase()
        )).toBe('#28cd41')
    })
})
