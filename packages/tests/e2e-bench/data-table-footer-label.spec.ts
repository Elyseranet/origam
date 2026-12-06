import { expect, test } from '@playwright/test'
import { openBench } from './_support/bench'
import { n } from './_support/data-layout-scene'
import { ITEMS, SORTABLE_HEADERS } from './_support/data-table-data'

/**
 * SPEC — OrigamDataTableFooter, libelle « Items per page » (#1162)
 * Le libelle ne doit jamais etre rogne : son texte tient dans sa boite
 * (scrollWidth <= clientWidth) et dans le viewport (left >= 0).
 */
// #1727 L5 — Histoire Variant 0 (Design): sortable headers + the 5 items, no other prop.
const SCENE = n('OrigamDataTable', { headers: SORTABLE_HEADERS, items: ITEMS })

for (const width of [320, 375, 768, 1280]) {
    for (const mode of ['light', 'dark']) {
        test(`libelle non rogne — ${width}px ${mode}`, async ({ page }) => {
            await page.setViewportSize({ width, height: 800 })
            await openBench(page, SCENE)
            const label = page.locator('.origam-data-table-footer__items-per-page > span').first()
            await label.waitFor({ state: 'attached', timeout: 20000 })
            const m = await label.evaluate((el, mode) => {
                const doc = el.ownerDocument
                doc.documentElement.setAttribute('data-mode', mode)
                const rng = doc.createRange()
                rng.selectNodeContents(el)
                const t = rng.getBoundingClientRect()
                const r = el.getBoundingClientRect()
                return {
                    text: el.textContent, left: r.left, textLeft: t.left, cw: el.clientWidth, sw: el.scrollWidth,
                    vw: doc.documentElement.clientWidth, overflow: getComputedStyle(el).overflow
                }
            }, mode)
            console.log(JSON.stringify({ width, mode, ...m }))
            expect(m.textLeft).toBeGreaterThanOrEqual(0)
            expect(m.sw).toBeLessThanOrEqual(m.cw)
        })
    }
}
