/**
 * Parallaxe du hero « enso » (#1593, spec v12 § 3) : pointeur en x ET en y, défilement,
 * tactile = défilement seul, reduced-motion = tout figé. Mesuré en navigateur
 * (`getComputedStyle` : `translate` porte le pointeur, `transform` le défilement).
 *
 *   npm exec -w @origam/tests -- playwright test \
 *     --config=playwright.marketing.config.ts home-hero-parallax
 */

import { expect, test, type Page } from '@playwright/test'
import { waitForHydration } from './_support/hydration'

const BASE = process.env.MARKETING_BASE_URL ?? 'http://localhost:3000'

/** Amplitudes pointeur (px au bord du hero) attendues, spec § 3. */
const MOUSE: Record<string, [number, number]> = {
    sun: [10, 8], mountains: [12, 6], landscape: [20, 8], pagoda: [26, 10], sakura: [40, 14], enso: [28, 18]
}
/** Défilement (`speed`) attendu par plan. */
const SCROLL: Record<string, number> = { sun: 0.35, mountains: 0.28, landscape: 0.16, pagoda: 0.12, sakura: 0.05, enso: 0.2 }

interface IPlaneMove { mx: number, my: number, sy: number }

async function read (page: Page): Promise<Record<string, IPlaneMove>> {
    return page.evaluate(() => Object.fromEntries([...document.querySelectorAll('#hero .origam-parallax__layer')].map((layer) => {
        const key = (layer.querySelector('[data-cy]') as HTMLElement).dataset.cy!.replace('hero-plane-', '')
        const cs = getComputedStyle(layer)
        const matrix = new DOMMatrix(cs.transform === 'none' ? undefined : cs.transform)
        const [mx, my] = cs.translate === 'none' ? [0, 0] : cs.translate.split(' ').map(parseFloat)

        return [key, { mx: mx || 0, my: my || 0, sy: matrix.f }]
    })))
}

async function point (page: Page, fx: number, fy: number) {
    const box = (await page.locator('#hero').boundingBox())!
    await page.mouse.move(box.x + box.width * fx, box.y + box.height * fy, { steps: 4 })
    await page.waitForTimeout(900)
}

test.describe('Hero enso — parallaxe', () => {
    test('pointeur : chaque plan bouge en x ET en y, à l\'amplitude de la spec', async ({ browser }) => {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
        const page = await ctx.newPage()
        await page.goto(BASE)
        await waitForHydration(page)
        await point(page, 0.25, 0.25)
        const a = await read(page)
        await point(page, 0.75, 0.75)
        const b = await read(page)
        // de -0,5 a +0,5 : un rapport entier d amplitude, sur chaque axe
        for (const [key, [ax, ay]] of Object.entries(MOUSE)) {
            expect(b[key].mx - a[key].mx, `${key} x`).toBeCloseTo(ax, 0)
            expect(b[key].my - a[key].my, `${key} y`).toBeCloseTo(ay, 0)
        }
        await ctx.close()
    })

    for (const height of [900, 640]) {
        test(`repos : aucun décalage au chargement, fenêtre de ${height} px de haut`, async ({ browser }) => {
            const ctx = await browser.newContext({ viewport: { width: 1440, height } })
            const page = await ctx.newPage()
            await page.goto(BASE)
            await waitForHydration(page)
            await page.waitForTimeout(600)
            for (const [key, m] of Object.entries(await read(page))) {
                expect(m.sy, `${key} au repos`).toBeCloseTo(0, 1)
            }
            await ctx.close()
        })
    }

    test('défilement : chaque plan descend à sa vitesse, sans bouger en x', async ({ browser }) => {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
        const page = await ctx.newPage()
        await page.goto(BASE)
        await waitForHydration(page)
        await page.waitForTimeout(500)
        const before = await read(page)
        await page.evaluate(() => window.scrollTo(0, 400))
        await page.waitForTimeout(500)
        const after = await read(page)
        for (const [key, k] of Object.entries(SCROLL)) {
            const slope = (after[key].sy - before[key].sy) / 400
            expect(slope, `${key} défilement`).toBeCloseTo(k, 1)
            expect(after[key].mx, `${key} x au défilement`).toBe(before[key].mx)
        }
        await ctx.close()
    })

    test('tactile : le pointeur ne fait rien, le défilement oui', async ({ browser }) => {
        const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
        const page = await ctx.newPage()
        await page.goto(BASE)
        await waitForHydration(page)
        await page.evaluate(() => document.querySelector('#hero')!.dispatchEvent(new MouseEvent('mousemove', { clientX: 50, clientY: 50, bubbles: true })))
        await page.waitForTimeout(600)
        const still = await read(page)
        for (const m of Object.values(still)) {
            expect(m.mx).toBe(0)
            expect(m.my).toBe(0)
        }
        await page.evaluate(() => window.scrollTo(0, 300))
        await page.waitForTimeout(500)
        const scrolled = await read(page)
        expect(scrolled.mountains.sy).toBeGreaterThan(still.mountains.sy + 30)
        await ctx.close()
    })

    test('prefers-reduced-motion : tout reste figé, pointeur et défilement', async ({ browser }) => {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
        const page = await ctx.newPage()
        await page.goto(BASE)
        await waitForHydration(page)
        await point(page, 0.1, 0.1)
        await page.evaluate(() => window.scrollTo(0, 400))
        await page.waitForTimeout(500)
        for (const m of Object.values(await read(page))) {
            expect(m).toEqual({ mx: 0, my: 0, sy: 0 })
        }
        await ctx.close()
    })

    test('aucun écart d\'hydratation dans la console (pointeur fin)', async ({ browser }) => {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
        const page = await ctx.newPage()
        const bad: string[] = []
        page.on('console', (m) => { if (/hydrat|mismatch/i.test(m.text())) bad.push(m.text()) })
        await page.goto(BASE)
        await waitForHydration(page)
        expect(bad).toEqual([])
        await ctx.close()
    })

    test('aucun écart d\'hydratation sous prefers-reduced-motion', async ({ browser }) => {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
        const page = await ctx.newPage()
        const bad: string[] = []
        page.on('console', (m) => { if (/hydrat|mismatch/i.test(m.text())) bad.push(m.text()) })
        await page.goto(BASE)
        await waitForHydration(page)
        expect(bad).toEqual([])
        await ctx.close()
    })
})
