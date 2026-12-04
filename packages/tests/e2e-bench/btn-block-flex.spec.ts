import { expect, test } from '@playwright/test'
import type { Locator, Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import { btn, wrapper } from './_support/btn-scenes'

/**
 * SPEC — OrigamBtn `block` dans un parent flex (#1095)
 *
 * `.origam-btn--block` portait `flex: 1 0 auto` : dans un parent flex en COLONNE
 * le bouton GRANDISSAIT sur l'axe principal (80 px au lieu de 44 px dans une carte
 * a hauteur egale, 132 px dans une colonne de 200 px). Desormais `flex: 0 0 auto`
 * + `width: 100%` : pleine largeur, aucune croissance.
 *
 * ## Pourquoi Playwright
 * `getComputedStyle` sous jsdom ne resout jamais `var()` (CLAUDE.md) et le
 * `<style scoped>` n'y est pas injecte : seul un vrai navigateur repond.
 *
 * ## Temoin A/B
 * Les tests « [rouge avant] » echouent sur `origin/develop`. Les autres sont des
 * temoins de non-regression (largeur, plafond max-width, stacked, wrap).
 *
 * Variant 16 de la story OrigamBtn = « Prop — block (flex column) » — migree vers le banc
 * du playground (#1727, lot L2) : meme arbre de wrappers, memes styles inline, memes data-cy.
 */

const CARD = 'display: flex; flex-direction: column; gap: 8px; width: 200px; padding: 8px; border: 1px dashed currentColor;'
const LARGE_BLOCK = { block: true, size: 'large', text: 'Action' }

/** Variant « Prop — block (flex column) » de la story OrigamBtn. */
const SCENE = wrapper('btn-block-columns', 'display: flex; gap: 16px; align-items: stretch; flex-wrap: wrap;', [
    wrapper('btn-block-card-short', CARD, [
        instance('html:span', {}, { id: 'short-label', slotContent: 'Short' }),
        btn({ ...LARGE_BLOCK, 'data-cy': 'btn-block-short' }, { id: 'short' })
    ]),
    wrapper('btn-block-card-long', CARD, [
        instance('html:span', {}, { id: 'long-label', slotContent: 'A much longer paragraph of text that forces this card to be taller than its neighbour, so the row stretches the shorter one to the same height.' }),
        btn({ ...LARGE_BLOCK, 'data-cy': 'btn-block-long' }, { id: 'long' })
    ]),
    wrapper('btn-block-card-tall', CARD.replace('width: 200px;', 'width: 200px; height: 200px;'), [
        instance('html:span', {}, { id: 'tall-label', slotContent: 'Fixed height column' }),
        btn({ ...LARGE_BLOCK, 'data-cy': 'btn-block-tall' }, { id: 'tall' })
    ]),
    wrapper('btn-block-row', 'display: flex; flex-direction: row; gap: 8px; width: 320px; padding: 8px; border: 1px dashed currentColor;', [
        btn({ ...LARGE_BLOCK, text: 'Row', 'data-cy': 'btn-block-in-row' }, { id: 'row' })
    ]),
    wrapper('btn-block-edge', 'display: flex; flex-direction: column; gap: 8px; width: 240px; height: 360px; padding: 8px; border: 1px dashed currentColor;', [
        btn({ block: true, stacked: true, size: 'large', prependIcon: 'mdi-home', text: 'Stacked', 'data-cy': 'btn-block-stacked' }, { id: 'stacked' }),
        btn({ block: true, wrap: true, size: 'large', text: 'A label long enough to wrap on several lines inside the button', 'data-cy': 'btn-block-wrapped' }, { id: 'wrapped' }),
        btn({ block: true, size: 'large', text: 'Capped', style: '--origam-btn---max-width: 120px;', 'data-cy': 'btn-block-capped' }, { id: 'capped' })
    ])
])

interface IBox { height: number, width: number, parentContentWidth: number, parentHeight: number, flexGrow: string, flexBasis: string }

const box = (loc: Locator): Promise<IBox> => loc.evaluate((el) => {
    const parent = el.parentElement as HTMLElement
    const pcs = getComputedStyle(parent)
    const r = el.getBoundingClientRect()
    const cs = getComputedStyle(el)
    return {
        height: r.height,
        width: r.width,
        parentContentWidth: parent.clientWidth - parseFloat(pcs.paddingLeft) - parseFloat(pcs.paddingRight),
        parentHeight: parent.getBoundingClientRect().height,
        flexGrow: cs.flexGrow,
        flexBasis: cs.flexBasis
    }
})

const open = async (page: Page): Promise<Page> => {
    await openBench(page, SCENE)
    await expect(page.locator('[data-cy="btn-block-columns"]')).toBeVisible({ timeout: 15000 })
    await page.evaluate(() => document.fonts.ready.then(() => undefined))
    return page
}

test.describe('OrigamBtn — block dans un parent flex (#1095)', () => {
    test.setTimeout(60000)

    test('[rouge avant] flex-grow vaut 0 sur un bouton block', async ({ page }) => {
        const sb = await open(page)
        const m = await box(sb.locator('[data-cy="btn-block-short"]'))
        expect(m.flexGrow).toBe('0')
    })

    test('[rouge avant] carte etiree a hauteur egale : le bouton garde sa hauteur propre (44 px, pas etire a 188 px comme avant)', async ({ page }) => {
        const sb = await open(page)
        const short = await box(sb.locator('[data-cy="btn-block-short"]'))
        const long = await box(sb.locator('[data-cy="btn-block-long"]'))
        // Precondition du defaut : la carte courte a bien ete etiree par la rangee.
        expect(short.parentHeight).toBeGreaterThan(short.height + 40)
        expect(short.parentHeight).toBeCloseTo(long.parentHeight, 0)
        expect(short.height).toBeCloseTo(44, 0)
        expect(long.height).toBeCloseTo(short.height, 0)
    })

    test('[rouge avant] colonne de 200 px de haut : le bouton ne grandit plus (168 px avant)', async ({ page }) => {
        const sb = await open(page)
        const m = await box(sb.locator('[data-cy="btn-block-tall"]'))
        expect(m.parentHeight).toBeGreaterThanOrEqual(200)
        expect(m.height).toBeCloseTo(44, 0)
    })

    test('temoin : la largeur vaut 100 % du parent en colonne', async ({ page }) => {
        const sb = await open(page)
        for (const cy of ['btn-block-short', 'btn-block-long', 'btn-block-tall']) {
            const m = await box(sb.locator(`[data-cy="${cy}"]`))
            expect(m.width, cy).toBeCloseTo(m.parentContentWidth, 0)
        }
    })

    test('temoin : la largeur vaut 100 % du parent en ligne', async ({ page }) => {
        const sb = await open(page)
        const m = await box(sb.locator('[data-cy="btn-block-in-row"]'))
        expect(m.width).toBeCloseTo(m.parentContentWidth, 0)
    })

    test('[rouge avant] stacked + block garde la pleine largeur', async ({ page }) => {
        const sb = await open(page)
        const m = await box(sb.locator('[data-cy="btn-block-stacked"]'))
        expect(m.width).toBeCloseTo(m.parentContentWidth, 0)
        expect(m.flexGrow).toBe('0')
    })

    test('temoin : wrap + block grandit pour son contenu, pas pour le parent', async ({ page }) => {
        const sb = await open(page)
        const wrapped = await box(sb.locator('[data-cy="btn-block-wrapped"]'))
        expect(wrapped.width).toBeCloseTo(wrapped.parentContentWidth, 0)
        // Plusieurs lignes : plus haut qu'un bouton d'une ligne...
        expect(wrapped.height).toBeGreaterThan(44.5)
        // ... mais loin de la hauteur du parent (360 px) qu'il remplissait avant.
        expect(wrapped.height).toBeLessThan(wrapped.parentHeight / 2)
    })

    test('temoin : max-width ne plafonne pas un bouton block (min-width: 100% l emporte, inchange)', async ({ page }) => {
        const sb = await open(page)
        const m = await box(sb.locator('[data-cy="btn-block-capped"]'))
        expect(m.width).toBeCloseTo(m.parentContentWidth, 0)
    })
})
