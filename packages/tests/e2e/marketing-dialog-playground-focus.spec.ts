/**
 * marketing-dialog-playground-focus.spec.ts — le dialog de demonstration ne vole pas le focus (#1698)
 *
 * ⛔ Vise le site Nuxt servi (build de production), jamais Histoire. Lit la base.
 *
 * Sur /components/dialog, l'apercu et le playground embarquent un `OrigamDialog` ouvert. Son piege de focus
 * (`retainFocus`, ecouteur `focusin` du document) reprenait tout focus pose hors de lui : un bouton de la fiche
 * focalise laissait `document.activeElement` sur le bouton « Close » du dialog. Le clavier ne pouvait plus
 * atteindre le reste de la page.
 */

import { expect, test } from '@playwright/test'

import { requireMarketingDb } from './_support/require-marketing-db'

requireMarketingDb()

test.describe('/components/dialog — focus (#1698)', () => {
    test.setTimeout(90_000)

    test('le dialog de demonstration est ouvert, et un focus pose hors de lui y reste', async ({ page }) => {
        await page.goto('/components/dialog', { waitUntil: 'load' })
        const dialog = page.locator('[role="dialog"]').first()
        await expect(dialog).toBeVisible({ timeout: 30_000 })
        await page.waitForTimeout(1500)

        const result = await page.evaluate(() => {
            const inDialog = (el: Element) => !!el.closest('[role="dialog"], .origam-overlay')
            const buttons = [...document.querySelectorAll<HTMLElement>('main button, main a[href]')]
                .filter(el => !inDialog(el) && el.getClientRects().length > 0)
                .slice(0, 5)
            return buttons.map(el => {
                el.focus()
                return { label: el.textContent?.trim().slice(0, 30) ?? '', kept: document.activeElement === el }
            })
        })

        expect(result.length).toBeGreaterThan(0)
        expect(result.filter(r => !r.kept)).toEqual([])
    })

    test('clavier : Tab depuis un bouton de la fiche ne ramene pas le focus dans le dialog', async ({ page }) => {
        await page.goto('/components/dialog', { waitUntil: 'load' })
        await expect(page.locator('[role="dialog"]').first()).toBeVisible({ timeout: 30_000 })
        await page.waitForTimeout(1500)

        await page.evaluate(() => {
            const el = [...document.querySelectorAll<HTMLElement>('main button')]
                .find(b => !b.closest('[role="dialog"], .origam-overlay') && b.getClientRects().length > 0)
            el?.focus()
        })
        for (let i = 0; i < 4; i++) {
            await page.keyboard.press('Tab')
            const inside = await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'))
            expect(inside).toBe(false)
        }
    })
})
