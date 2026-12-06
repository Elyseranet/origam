import { expect, test } from '@playwright/test'
import { openBench } from './_support/bench'
import { loadScenes } from './_support/scenes'

// Migrated from `e2e/data-list-surface.spec.ts` (Histoire, #1727 L7a).
//
// #1128 — a <dl> must not paint its own surface: on a coloured / gradient
// parent it has to stay transparent, inherit the parent's colour and not clip.
// The bench is pinned data-theme="light" like Histoire was; the dark sheets carry
// the same three values (checked by the token twin guard, not by this spec).
const scene = loadScenes('data-list-surface')

test.describe('OrigamDataList — no own surface (#1128)', () => {
    test.setTimeout(45000)

    test('transparent background, inherited colour, visible overflow', async ({ page }) => {
        await openBench(page, scene('OrigamDataList::Design'))
        const dl = page.locator('.origam-data-list').first()
        await expect(dl).toBeVisible({ timeout: 5000 })
        // Read-only measurement in ONE evaluate: no post-render mutation.
        const m = await dl.evaluate((el) => {
            const cs = getComputedStyle(el)
            const parent = getComputedStyle(el.parentElement as HTMLElement)
            return { bg: cs.backgroundColor, overflow: cs.overflow, color: cs.color, parentColor: parent.color }
        })
        expect(m.bg).toBe('rgba(0, 0, 0, 0)')
        expect(m.overflow).toBe('visible')
        expect(m.color).toBe(m.parentColor)
    })
})
