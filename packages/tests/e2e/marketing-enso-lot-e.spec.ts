/**
 * marketing-enso-lot-e.spec.ts — rendu enso du lot E (#1649) : Overlay & Surface, Typography, Utilities
 *
 * Mesure, dans le playground des fiches /components/<slug> (le composant réel, thème `enso`), en
 * clair et en sombre, le rendu que le bloc `components` d'`enso.theme.ts` pose :
 *  - Dialog : la carte qu'il enveloppe a rayon 12px, filet 1px et fond « raised » ; la surface
 *    flotte (ombre) — c'est la vérification de #1523 (les défauts de Card ne l'écrasent pas) ;
 *  - Picker : fond « raised » ;
 *  - Blockquote : rayon 12px ;
 *  - Watermark : motif en encre du mode, opacité 0,06 ;
 *  - contraste AA (>= 4,5:1) du texte porté par ces surfaces, filigrane compris.
 * `data-theme` / `data-mode` sont relus DANS le même `evaluate` que les valeurs.
 */

import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

const MODES = ['light', 'dark'] as const
type TMode = typeof MODES[number]

const RAISED = { light: 'rgb(255, 250, 247)', dark: 'rgb(36, 27, 48)' } as const
const INK = { light: '#1b1127', dark: '#fafafa' } as const
const INK_RGB = { light: 'rgb(27, 17, 39)', dark: 'rgb(250, 250, 250)' } as const

async function openFiche (page: Page, slug: string, mode: TMode, ready: string): Promise<void> {
    test.setTimeout(120_000)
    const baseURL = test.info().project.use.baseURL!
    await page.context().addCookies([
        { name: 'origam-theme', value: 'enso', url: baseURL },
        { name: 'origam-mode', value: mode, url: baseURL }
    ])
    await page.goto(`/components/${ slug }`, { waitUntil: 'load' })
    // le playground charge son hôte côté client : on attend le composant lui-même
    await page.locator(ready).first().waitFor({ state: 'attached', timeout: 90_000 })
}

/** Valeurs calculées d'un élément + axes du thème relus au même instant. */
function read (page: Page, selector: string) {
    return page.evaluate((sel) => {
        const el = document.querySelector(sel)
        if (!el) return null
        const c = getComputedStyle(el)
        return {
            theme: document.documentElement.dataset.theme,
            mode: document.documentElement.dataset.mode,
            bg: c.backgroundColor,
            radius: c.borderTopLeftRadius,
            border: c.borderTopWidth,
            shadow: c.boxShadow,
            bgImage: c.backgroundImage,
            maskImage: c.maskImage
        }
    }, selector)
}

/** Contraste WCAG de `fg` sur `bg` (couleurs CSS quelconques, résolues par un canvas). */
function contrast (page: Page, fg: string, bg: string): Promise<number> {
    return page.evaluate(([a, b]) => {
        const rgb = (css: string): number[] => {
            const cv = document.createElement('canvas').getContext('2d')!
            cv.fillStyle = '#000'; cv.fillStyle = css; cv.fillRect(0, 0, 1, 1)
            return Array.from(cv.getImageData(0, 0, 1, 1).data).slice(0, 3)
        }
        const lum = ([r, g, bl]: number[]): number => {
            const f = (v: number): number => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4 }
            return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(bl)
        }
        const [l1, l2] = [lum(rgb(a)), lum(rgb(b))]
        return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
    }, [fg, bg])
}

test.describe('enso · lot E (#1649)', () => {
    for (const mode of MODES) {
        test(`${ mode } — Dialog : la carte est une surface flottante au langage enso (#1523)`, async ({ page }) => {
            await openFiche(page, 'dialog', mode, '.pg-preview__stage .origam-overlay__content .origam-card')
            const card = await read(page, '.pg-preview__stage .origam-overlay__content .origam-card')
            expect(card).not.toBeNull()
            expect(card!.theme).toBe('enso')
            expect(card!.mode).toBe(mode)
            expect(card!.radius).toBe('12px')
            expect(card!.border).toBe('1px')
            expect(card!.bg).toBe(RAISED[mode])

            // la surface flotte : une ombre (portée par la carte ou par le conteneur de l'overlay)
            const shadow = await page.evaluate(() => [
                '.pg-preview__stage .origam-overlay__content .origam-card',
                '.pg-preview__stage .origam-overlay__content'
            ].map(s => getComputedStyle(document.querySelector(s)!).boxShadow))
            expect(shadow.some(s => s !== 'none' && !/ 0px 0px 0px 0px$/.test(s))).toBe(true)

            // le texte du titre reste lisible sur la surface (AA)
            const title = await page.evaluate(() => {
                const t = document.querySelector('.pg-preview__stage .origam-card-header__title')!
                return getComputedStyle(t).color
            })
            expect(await contrast(page, title, card!.bg)).toBeGreaterThanOrEqual(4.5)
        })

        test(`${ mode } — Picker : fond « raised »`, async ({ page }) => {
            await openFiche(page, 'picker', mode, '.pg-preview__stage .origam-sheet')
            const sheet = await read(page, '.pg-preview__stage .origam-picker, .pg-preview__stage .origam-sheet')
            expect(sheet!.theme).toBe('enso')
            expect(sheet!.mode).toBe(mode)
            expect(sheet!.bg).toBe(RAISED[mode])
        })

        test(`${ mode } — Blockquote : rayon 12px, texte lisible (AA)`, async ({ page }) => {
            await openFiche(page, 'blockquote', mode, '.pg-preview__stage .origam-blockquote')
            const bq = await read(page, '.pg-preview__stage .origam-blockquote')
            expect(bq!.theme).toBe('enso')
            expect(bq!.mode).toBe(mode)
            expect(bq!.radius).toBe('12px')

            const { fg, bg } = await page.evaluate(() => {
                const el = document.querySelector('.pg-preview__stage .origam-blockquote__body')!
                let b = el as HTMLElement | null
                while (b && getComputedStyle(b).backgroundColor === 'rgba(0, 0, 0, 0)') b = b.parentElement
                return { fg: getComputedStyle(el).color, bg: getComputedStyle(b ?? document.body).backgroundColor }
            })
            expect(await contrast(page, fg, bg)).toBeGreaterThanOrEqual(4.5)
        })

        test(`${ mode } — Watermark : encre du mode à 0,06, le texte reste lisible (AA)`, async ({ page }) => {
            await openFiche(page, 'watermark', mode, '.pg-preview__stage .origam-watermark__layer')
            const layer = await read(page, '.pg-preview__stage .origam-watermark__layer')
            expect(layer!.theme).toBe('enso')
            expect(layer!.mode).toBe(mode)
            // #1842 : le glyphe est un mask-image (SVG data-URI, porte l'opacité) et l'encre le background-color
            const svg = decodeURIComponent(layer!.maskImage)
            expect(svg).toContain('opacity="0.06"')
            expect(layer!.bg).toBe(INK_RGB[mode])

            // pire cas : le glyphe (encre à 6 %) sous le texte de la carte
            const { fg, bg } = await page.evaluate(([ink]) => {
                const card = document.querySelector('.pg-preview__stage .origam-card')!
                const txt = card.querySelector('.origam-card__content, .origam-card-text') ?? card
                const cv = document.createElement('canvas').getContext('2d')!
                const px = (css: string): number[] => { cv.fillStyle = '#000'; cv.fillStyle = css; cv.fillRect(0, 0, 1, 1); return Array.from(cv.getImageData(0, 0, 1, 1).data).slice(0, 3) }
                const base = px(getComputedStyle(card).backgroundColor), i = px(ink)
                const mixed = base.map((v, k) => Math.round(v * 0.94 + i[k] * 0.06))
                return { fg: getComputedStyle(txt).color, bg: `rgb(${ mixed.join(',') })` }
            }, [INK[mode]])
            expect(await contrast(page, fg, bg)).toBeGreaterThanOrEqual(4.5)
        })
    }
})
