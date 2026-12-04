import { expect, test } from '@playwright/test'
import { openBench } from './_support/bench'
import { loadScenes } from './_support/scenes'

/**
 * Migrated from `e2e/story-sandbox-ids.spec.ts` (Histoire, #1727 L6) — ids unique in the document (#1424).
 *
 * The Histoire spec measured the `__sandbox` document, which mounts the story in TWO Vue apps (hidden +
 * visible) and asserted that. That second app is a Histoire artefact and does not exist on the bench,
 * so `apps` is asserted to be 1 here instead of 2. What stays: no id may appear twice, on the same three
 * Design Variants (TextField, Field, Btn), inside the same `<origam-app>` frame.
 */
const scene = loadScenes('story-sandbox-ids')
const KEYS = ['OrigamTextField::#0', 'OrigamField::#0', 'OrigamBtn::#0']

for (const key of KEYS) {
    test(`${key} — aucun id duplique dans le document`, async ({ page }) => {
        test.setTimeout(60000)
        await openBench(page, scene(key))
        await expect(page.locator('.origam-app').first()).toBeAttached({ timeout: 15000 })

        const r = await page.locator('body').evaluate(() => {
            const counts: Record<string, number> = {}
            document.querySelectorAll('[id]').forEach((e) => { counts[e.id] = (counts[e.id] ?? 0) + 1 })
            return {
                dups: Object.entries(counts).filter(([, n]) => n > 1),
                apps: document.querySelectorAll('.origam-app').length
            }
        })
        expect(r.apps).toBe(1)
        expect(r.dups).toEqual([])
    })
}
