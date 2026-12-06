import { expect, test, type Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * Migrated from `e2e/infinite-scroll-load.spec.ts` (Histoire, #1727 L7a).
 * The `@load` handler of the `Design` Variant takes `{ done }` and cannot travel in a
 * JSON scene, so `test:InfiniteScrollLoad` supplies it (G3/G4).
 *
 * Pre-fix `hasEndIntersect` was `props.side === 'end' || 'both'` — the
 * raw string `'both'` made the OR always truthy, but separately the
 * empty/error slots gated on `hasStartIntersect` even on the END
 * side, masking the issue. The user reported the lazy load didn't
 * fire on scroll. Fixing the boolean expression restored the
 * intersect-driven load path.
 *
 * Note (carried over): `OrigamInfiniteScrollIntersect` calls `useIntersectionObserver`
 * without `root: props.rootRef`; per MDN an IntersectionObserver target is clipped by ALL
 * ancestor scroll containers, so the scenario still works. Worth a follow-up for
 * scenarios this fixture does not exercise.
 */
const countItems = (page: Page) =>
    page.locator('.origam-infinite-scroll > div').evaluateAll(els => els.filter(e => /Item \d+/.test(e.textContent || '')).length)

test('OrigamInfiniteScroll — scroll-to-bottom triggers load (intersect mode)', async ({ page }) => {
    test.setTimeout(60_000)
    await openBench(page, instance('test:InfiniteScrollLoad'))
    await expect(page.locator('.origam-infinite-scroll').first()).toBeVisible({ timeout: 8000 })

    const initial = await countItems(page)
    expect(initial).toBe(20)

    await page.locator('.origam-infinite-scroll').first().evaluate(el => {
        (el as HTMLElement).scrollTo({ top: (el as HTMLElement).scrollHeight, behavior: 'instant' as ScrollBehavior })
    })
    await page.waitForTimeout(2500)

    const after = await countItems(page)
    expect(after).toBeGreaterThan(initial)
})
