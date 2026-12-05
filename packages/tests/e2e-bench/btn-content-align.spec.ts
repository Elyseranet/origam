import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'
import { openBench } from './_support/bench'
import { BTN_WRAP } from './_support/btn-scenes'

/**
 * SPEC — OrigamBtn : alignement du contenu par jetons (#1304)
 *
 * `__content { justify-content }` et `--wrap __content { text-align }` etaient en dur
 * (`center`). Ils lisent maintenant `--origam-btn__content---justify-content` et
 * `--origam-btn__content---text-align`, declares a `center` : defaut inchange.
 *
 * Le jeton est pose AVANT le chargement (addInitScript + feuille adoptee), jamais par
 * mutation apres rendu (CLAUDE.md : un element deja rendu peut rester perime dans le
 * bac a sable Histoire). Temoin A/B : le test « [rouge avant] » echoue sur le parent.
 *
 * Migre vers le banc du playground (#1727, lot L2) : le jeton est pose par addInitScript sur
 * le document de premier niveau (plus d'iframe `__sandbox`, donc plus de garde `location.href`).
 *
 * Variant 15 de la story = « Prop — wrap » (bouton `block` de 320 px, libelle sur 2+ lignes).
 */
const measure = async (page: Page) => {
    const btn = page.locator('.origam-btn').first()
    await expect(btn).toBeVisible({ timeout: 15000 })
    return btn.evaluate((el) => {
        const content = el.querySelector('.origam-btn__content') as HTMLElement
        const text = document.createRange()
        text.selectNodeContents(content)
        const lefts = Array.from(text.getClientRects()).map((r) => Math.round(r.left * 10) / 10)
        const cs = getComputedStyle(content)
        return { lefts, justify: cs.justifyContent, textAlign: cs.textAlign, contentLeft: content.getBoundingClientRect().left }
    })
}

test.describe('OrigamBtn — alignement du contenu (#1304)', () => {
    test.setTimeout(60000)

    test('temoin : sans jeton, le contenu reste centre', async ({ page }) => {
        await openBench(page, BTN_WRAP)
        const m = await measure(page)
        expect(m.justify).toBe('center')
        expect(m.textAlign).toBe('center')
        // Centre : les deux lignes (de largeurs differentes) ne partagent pas le meme bord.
        expect(Math.max(...m.lefts) - Math.min(...m.lefts)).toBeGreaterThan(5)
    })

    test('[rouge avant] jetons flex-start / start : les lignes du libelle wrap sont alignees au debut', async ({ page }) => {
        await page.addInitScript(() => {
            const sheet = new CSSStyleSheet()
            sheet.replaceSync(':root{--origam-btn__content---justify-content:flex-start;--origam-btn__content---text-align:start}')
            document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet]
        })
        await openBench(page, BTN_WRAP)
        const m = await measure(page)
        // Chromium recent serialises the computed flex-start as flow-start (same value).
        expect(m.justify).toMatch(/^(flex|flow)-start$/)
        expect(m.textAlign).toBe('start')
        // Au moins deux lignes, toutes au meme bord de debut (a l'ecart de bearing pres du glyphe).
        expect(m.lefts.length).toBeGreaterThanOrEqual(2)
        expect(Math.max(...m.lefts) - Math.min(...m.lefts)).toBeLessThanOrEqual(3)
        expect(Math.abs(m.lefts[0] - m.contentLeft)).toBeLessThanOrEqual(3)
    })
})
