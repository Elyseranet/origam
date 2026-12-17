/**
 * #1827 — carte de la démo /why-origam, identité glass, mode sombre : chaque texte visible >= 4,5:1.
 *
 * Mesure PAR PIXEL, flou réel inclus : le texte de la carte est rendu transparent, on capture la page,
 * puis on lit les pixels sous chaque boîte de texte et on calcule le contraste contre la couleur réelle
 * du texte. (Une mesure « sur le fond plat » ou sur un pic opaque ne voit pas le blob sous la carte.)
 * Les éléments hors page (bulle de dev Nuxt) sont masqués : posés sur un libellé, ils donnent 1,02:1.
 *
 * Run : MARKETING_BASE_URL=http://localhost:3011 npm exec -w @origam/tests -- playwright test \
 *         --config=playwright.marketing.config.ts marketing-why-demo-glass-contrast
 */
import { expect, test } from '@playwright/test'

const MIN_RATIO = 4.5

for (const width of [1440, 1280, 390]) {
    test(`carte glass sombre de /why-origam : texte >= ${ MIN_RATIO }:1 à ${ width }px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 })
        await page.goto('/why-origam', { waitUntil: 'load' })
        const glass = page.locator('[data-cy="why-demo-identity-glass"]')
        await glass.waitFor({ state: 'visible', timeout: 20_000 })
        await page.waitForFunction(() => (document.querySelector('#__nuxt') as unknown as { __vue_app__?: { config: { globalProperties: { $nuxt?: { isHydrating?: boolean } } } } } | null)?.__vue_app__?.config.globalProperties.$nuxt?.isHydrating === false)

        await expect.poll(async () => {
            if (await page.locator('[data-cy="why-demo-stage"]').getAttribute('data-theme') !== 'glass') {
                await glass.scrollIntoViewIfNeeded()
                await glass.click()
            }
            return page.locator('[data-cy="why-demo-stage"]').getAttribute('data-theme')
        }, { timeout: 15_000 }).toBe('glass')
        await page.locator('[data-cy="why-demo-mode-dark"]').click()
        await expect(page.locator('[data-cy="why-demo-stage"]')).toHaveAttribute('data-mode', 'dark')
        await page.locator('.why-demo__stage').scrollIntoViewIfNeeded()
        await page.waitForTimeout(1500)

        await page.evaluate(() => {
            for (const el of Array.from(document.body.children) as HTMLElement[]) {
                if (el.id !== '__nuxt' && !['SCRIPT', 'STYLE'].includes(el.tagName)) el.style.display = 'none'
            }
        })
        const texts = await page.evaluate(() => {
            const card = document.querySelector('[data-cy="why-demo-stage"] .origam-card')!
            return Array.from(card.querySelectorAll('*'))
                .filter(e => Array.from(e.childNodes).some(n => n.nodeType === 3 && (n.textContent ?? '').trim()))
                .filter(e => getComputedStyle(e).visibility === 'visible')
                .map(e => { const c = getComputedStyle(e); const r = e.getBoundingClientRect(); return { t: (e.textContent ?? '').trim().slice(0, 24), color: c.color, x: r.x, y: r.y, w: r.width, h: r.height } })
        })
        expect(texts.length).toBeGreaterThan(5)

        await page.addStyleTag({ content: '[data-cy="why-demo-stage"] .origam-card * { color: transparent !important; text-shadow: none !important }' })
        await page.waitForTimeout(300)
        const b64 = (await page.screenshot({ type: 'png' })).toString('base64')

        const worst = await page.evaluate(async ({ data, boxes }) => {
            const lum = ([r, g, b]: number[]) => { const f = (v: number) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b) }
            const img = new Image(); img.src = `data:image/png;base64,${ data }`; await img.decode()
            const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height
            const g = cv.getContext('2d')!; g.drawImage(img, 0, 0)
            const dpr = img.width / window.innerWidth
            return boxes.map(t => {
                const m = /rgba?\((\d+), (\d+), (\d+)/.exec(t.color)!
                const fg = lum([+m[1], +m[2], +m[3]])
                const d = g.getImageData(Math.max(0, Math.floor(t.x * dpr)), Math.max(0, Math.floor(t.y * dpr)), Math.max(1, Math.ceil(t.w * dpr)), Math.max(1, Math.ceil(t.h * dpr))).data
                let min = 99
                for (let i = 0; i < d.length; i += 8) {
                    const bg = lum([d[i], d[i + 1], d[i + 2]]); const [hi, lo] = fg > bg ? [fg, bg] : [bg, fg]
                    min = Math.min(min, (hi + 0.05) / (lo + 0.05))
                }
                return { t: t.t, ratio: Math.round(min * 100) / 100 }
            })
        }, { data: b64, boxes: texts })

        expect(worst.filter(w => w.ratio < MIN_RATIO), JSON.stringify(worst)).toEqual([])
    })
}
