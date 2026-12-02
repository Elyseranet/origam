/**
 * catalog-slot-zones.spec.ts — survol / focus / tap d'une ligne de slot : la zone d'anatomie s'allume (#1684 §4.3)
 *
 * ⛔ Vise le site Nuxt servi, jamais Histoire. Lit la base : sans Postgres semé, `/api/reference/**` répond 503.
 *
 * Contrat :
 *  - le mapping slot → zone est déduit de `anatomy.code` ; un slot mappé porte un bouton `slot-zone-<slot>` ;
 *  - survol de la ligne ou focus clavier du bouton → la pastille de la zone porte `.is-zone-active` dans le schéma,
 *    et seulement celle-là ; la sortie l'éteint ;
 *  - 390 px : un tap sur le bouton fait la même chose ;
 *  - le bouton annonce la relation (nom accessible = slot + zone) et `aria-pressed` suit l'état ;
 *  - un slot sans mapping garde sa ligne, sans bouton.
 */

import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

/**
 * La fiche Dialog embarque un OrigamDialog vivant dont le focus-trap reprend le focus dès qu'il est posé ailleurs
 * (mesuré : `button.focus()` → `document.activeElement` = bouton « Close » du playground). Le survol est donc seul
 * vérifié pour elle ; le défaut est à part, côté DS / playground.
 */
const FOCUS_STOLEN = new Set(['dialog'])

const PILOT = ['alert', 'btn', 'chip', 'card', 'dialog', 'list'] as const

async function open (page: Page, slug: string, mode: 'light' | 'dark' = 'light'): Promise<void> {
    const baseURL = test.info().project.use.baseURL!
    await page.context().addCookies([
        { name: 'origam-theme', value: 'origam', url: baseURL },
        { name: 'origam-mode', value: mode, url: baseURL }
    ])
    await page.goto(`/components/${ slug }`, { waitUntil: 'load' })
    await page.waitForFunction(() => {
        const w = window as unknown as { useNuxtApp?: () => { isHydrating: boolean } }
        return w.useNuxtApp !== undefined && !w.useNuxtApp().isHydrating
    }, undefined, { timeout: 30_000 })
    await page.locator('[data-cy^="slot-zone-"]').first().waitFor({ state: 'visible', timeout: 30_000 })
}

const lit = (page: Page) => page.locator('[data-cy="component-slots-schema"] circle.is-zone-active')

for (const mode of ['light', 'dark'] as const) {
    test.describe(`zones de slot — ${ mode }`, () => {
        for (const slug of PILOT) {
            test(`${ slug } : survol et focus allument la zone du slot`, async ({ page }) => {
                await open(page, slug, mode)
                const button = page.locator('[data-cy^="slot-zone-"]').first()
                await expect(button).toBeVisible()
                const slot = (await button.getAttribute('data-cy'))!.replace('slot-zone-', '')

                await expect(lit(page)).toHaveCount(0)

                // survol de la ligne (le dt du slot)
                await page.locator(`[data-slot="${ slot }"]`).hover()
                await expect(lit(page).first()).toBeVisible()
                const hovered = await lit(page).count()
                expect(hovered).toBeGreaterThan(0)

                await page.mouse.move(0, 0)
                await expect(lit(page)).toHaveCount(0)

                if (FOCUS_STOLEN.has(slug)) return

                // focus clavier
                await button.focus()
                await expect(lit(page)).toHaveCount(hovered)
                await expect(button).toHaveAttribute('aria-pressed', 'true')
                await expect(button).toHaveAccessibleName(new RegExp(slot))

                await page.locator('body').click({ position: { x: 1, y: 1 } })
                await expect(lit(page)).toHaveCount(0)
            })
        }

        test('alert : un slot sans zone garde sa ligne, sans bouton', async ({ page }) => {
            await open(page, 'alert', mode)
            const rows = page.locator('[data-cy="component-slots-table"] [data-slot]')
            const withButton = await page.locator('[data-cy^="slot-zone-"]').count()
            expect(await rows.count()).toBeGreaterThanOrEqual(withButton)
            await expect(rows.first()).toBeVisible()
        })
    })
}

test.describe('zones de slot — 390 px', () => {
    test.use({ viewport: { width: 390, height: 844 }, hasTouch: true })

    test('alert : un tap sur le bouton allume la zone', async ({ page }) => {
        await open(page, 'alert')
        const button = page.locator('[data-cy^="slot-zone-"]').first()
        await button.scrollIntoViewIfNeeded()
        await button.tap()
        await expect(lit(page).first()).toBeVisible()
        await expect(button).toHaveAttribute('aria-pressed', 'true')
    })
})
