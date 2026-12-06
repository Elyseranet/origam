/**
 * home-cta-sunset.spec.ts — coucher de soleil du CTA et dosage D1 « Brume légère » (#1623)
 *
 * Contrat :
 *  - le disque descend au défilement derrière la crête : sa position verticale, mesurée à plusieurs niveaux
 *    de défilement, ne fait que croître ;
 *  - la frise est portée par la SCÈNE (`view-timeline: --home-cta-dusk`), pas par le soleil ; la scène et la section
 *    rognent en `overflow: clip` (un `overflow: hidden` créerait un conteneur de défilement et fausserait `view()`) ;
 *  - sous `prefers-reduced-motion: reduce` : soleil figé à mi-coucher (centre sur la crête), aucune animation,
 *    aucun pétale ;
 *  - dosage D1 : les pages éditoriales portent un nuage dans l'en-tête et cinq pétales dans la scène ;
 *    une fiche, une page légale et le contact n'ont ni l'un ni l'autre (le soleil seul).
 *
 * L'occlusion (0 pixel différent sous la crête, avec et sans soleil) se mesure par capture : voir le rapport de la PR.
 */

import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

const EDITORIAL = '/installation'
const NO_BRUME = ['/components/avatar', '/legal', '/contact', '/'] as const
const PETALS = 5

async function openCta (page: Page, path: string, mode: 'light' | 'dark' = 'light'): Promise<void> {
    const baseURL = test.info().project.use.baseURL!
    await page.context().addCookies([
        { name: 'origam-theme', value: 'origam', url: baseURL },
        { name: 'origam-mode', value: mode, url: baseURL }
    ])
    await page.goto(path, { waitUntil: 'load' })
    await page.locator('[data-cy="cta-sun"]').waitFor({ state: 'attached', timeout: 30_000 })
    await page.waitForFunction(() => getComputedStyle(document.querySelector('section.home-cta')!).backgroundImage.includes('linear-gradient'), undefined, { timeout: 30_000 })
    await page.evaluate(() => document.fonts.ready)
}

/** Défile jusqu'à `fraction` de la plage du soleil (`entry 0%` à `exit 20%` de la scène), bornée au pied de page. */
async function scrollToSunRange (page: Page, fraction: number): Promise<void> {
    await page.evaluate((f) => {
        const section = document.querySelector('section.home-cta') as HTMLElement
        const top = section.getBoundingClientRect().top + scrollY
        const from = top - innerHeight
        const to = top + 0.2 * section.offsetHeight
        const max = document.documentElement.scrollHeight - innerHeight
        scrollTo(0, Math.min(max, Math.round(from + (to - from) * f)))
    }, fraction)
    await page.waitForTimeout(400)
}

/** Haut du disque, en px depuis le haut de la section. */
function sunTop (page: Page): Promise<number> {
    return page.evaluate(() => {
        const sun = document.querySelector('[data-cy="cta-sun"]')!.getBoundingClientRect()
        return sun.top - document.querySelector('section.home-cta')!.getBoundingClientRect().top
    })
}

test.describe('CTA — coucher de soleil', () => {
    test('le disque descend au défilement, sans jamais remonter', async ({ page }) => {
        await page.setViewportSize({ width: 1440, height: 900 })
        await openCta(page, EDITORIAL)

        const tops: number[] = []
        for (const f of [0.05, 0.35, 0.65, 0.9]) {
            await scrollToSunRange(page, f)
            tops.push(await sunTop(page))
        }

        for (let i = 1; i < tops.length; i++) {
            expect(tops[i], `étape ${ i } (${ tops.map(Math.round).join(' → ') })`).toBeGreaterThan(tops[i - 1] + 20)
        }
        expect(tops[3] - tops[0], 'course totale du disque').toBeGreaterThan(200)
    })

    test('la frise est portée par la scène, qui rogne en clip', async ({ page }) => {
        await openCta(page, EDITORIAL)

        const read = await page.evaluate(() => {
            const scene = getComputedStyle(document.querySelector('[data-cy="cta-scene"]')!)
            const sun = getComputedStyle(document.querySelector('[data-cy="cta-sun"]')!)
            const section = getComputedStyle(document.querySelector('section.home-cta')!)
            return {
                timelineName: scene.viewTimelineName,
                sunTimeline: sun.animationTimeline,
                sceneOverflow: scene.overflow,
                sectionOverflow: section.overflow
            }
        })

        expect(read.timelineName).toBe('--home-cta-dusk')
        expect(read.sunTimeline).toBe('--home-cta-dusk')
        expect(read.sceneOverflow).toBe('clip')
        expect(read.sectionOverflow).toBe('clip')
    })

    test.describe('prefers-reduced-motion: reduce', () => {
        test.beforeEach(async ({ page }) => {
            await page.emulateMedia({ reducedMotion: 'reduce' })
        })

        test('soleil figé à mi-coucher : même place à deux défilements, centre sur la crête, aucune animation', async ({ page }) => {
            await page.setViewportSize({ width: 1440, height: 900 })
            await openCta(page, EDITORIAL)

            await scrollToSunRange(page, 0.1)
            const early = await sunTop(page)
            await scrollToSunRange(page, 0.9)
            const late = await sunTop(page)
            expect(Math.abs(late - early)).toBeLessThanOrEqual(1)

            const frozen = await page.evaluate(() => {
                const sun = document.querySelector('[data-cy="cta-sun"]') as HTMLElement
                return { animation: getComputedStyle(sun).animationName, translate: getComputedStyle(sun).translate }
            })
            expect(frozen.animation).toBe('none')
            expect(['none', '0px', '0px 0px']).toContain(frozen.translate)
        })

        test('aucun pétale', async ({ page }) => {
            await openCta(page, EDITORIAL)
            await expect(page.locator('[data-cy="cta-petals"]')).toBeHidden()
        })
    })
})

test.describe('Dosage D1 « Brume légère »', () => {
    test('page éditoriale : un nuage en parallaxe dans l\'en-tête, cinq pétales dans la scène', async ({ page }) => {
        await page.setViewportSize({ width: 1440, height: 900 })
        await openCta(page, EDITORIAL)

        const cloud = page.locator('[data-cy="page-header-cloud"] .enso-page-header__cloud')
        await expect(cloud).toHaveCount(1)
        await expect(cloud).toBeVisible()
        expect(await cloud.evaluate(el => getComputedStyle(el).backgroundImage)).toContain('/brand/enso/shared/cloud-1-')

        const layerShift = () => page.locator('[data-cy="page-header-cloud"]').evaluate((el) => {
            const t = getComputedStyle(el).transform
            return t === 'none' ? 0 : new DOMMatrix(t).m42
        })
        await page.evaluate(() => scrollTo(0, 0))
        await page.waitForTimeout(300)
        const rest = await layerShift()
        await page.evaluate(() => scrollTo(0, 300))
        await expect.poll(layerShift, { timeout: 5_000 }).not.toBeCloseTo(rest, 0)

        await expect(page.locator('[data-cy="cta-petals"] .enso-petals__petal')).toHaveCount(PETALS)
        await expect(page.locator('[data-cy="cta-petals"]')).toBeVisible()
    })

    for (const path of NO_BRUME) {
        test(`${ path } : le soleil seul, ni nuage ni pétale`, async ({ page }) => {
            await openCta(page, path)
            await expect(page.locator('[data-cy="cta-sun"]')).toHaveCount(1)
            await expect(page.locator('[data-cy="page-header-cloud"]')).toHaveCount(0)
            await expect(page.locator('[data-cy="cta-petals"]')).toHaveCount(0)
        })
    }

    /* #1748 : le nuage est coupé net à gauche et à droite si le pigment touche la bordure de l'AVIF. */
    for (const file of ['cloud-1-250.avif', 'cloud-1-500.avif']) {
        test(`${ file } : aucune bordure de l'image ne porte de pigment opaque`, async ({ page }) => {
            await page.goto(EDITORIAL, { waitUntil: 'load' })
            const edge = await page.evaluate(async (url) => {
                const bmp = await createImageBitmap(await (await fetch(url)).blob())
                const ctx = new OffscreenCanvas(bmp.width, bmp.height).getContext('2d')!
                ctx.drawImage(bmp, 0, 0)
                const { data, width, height } = ctx.getImageData(0, 0, bmp.width, bmp.height)
                const col = (x: number) => Math.max(...Array.from({ length: height }, (_, y) => data[(y * width + x) * 4 + 3]))
                const row = (y: number) => Math.max(...Array.from({ length: width }, (_, x) => data[(y * width + x) * 4 + 3]))
                return { left: col(0), right: col(width - 1), top: row(0), bottom: row(height - 1) }
            }, `/brand/enso/shared/${ file }`)
            for (const [side, alpha] of Object.entries(edge)) expect(alpha, `${ file } bord ${ side }`).toBeLessThan(16)
        })
    }

    test('le dosage D1 couvre toutes les pages éditoriales : support, roadmap, changelog, stability', async ({ page }) => {
        for (const path of ['/support', '/roadmap', '/changelog', '/stability']) {
            await openCta(page, path)
            await expect(page.locator('[data-cy="page-header-cloud"]'), path).toHaveCount(1)
            await expect(page.locator('[data-cy="cta-petals"] .enso-petals__petal'), path).toHaveCount(PETALS)
        }
    })
})
