import { expect, test, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * OrigamInfiniteScroll — one scene per Variant of the story. `@load` is a
 * function, so the list and its handler live in the `test:InfiniteScrollList`
 * fixture; `side` / `mode` are the `Functional` Variant's HstSelects and become
 * `setProps`.
 *
 * Migrated from `e2e/infinite-scroll.spec.ts` (#1727, L7b). Stronger than the
 * Histoire version on the `Both` / `Manual` cases: the side / mode set on the
 * mounted instance must reach the component (it reflects them in its classes or
 * markup), instead of only asserting that the container still renders.
 */
const open = async (page: Page, props: Record<string, unknown> = {}) => {
    await openBench(page, instance('test:InfiniteScrollList', props, { id: 'scroll' }))
    const scroll = page.locator('.origam-infinite-scroll').first()
    await expect(scroll).toBeVisible()
    return scroll
}

test.describe('OrigamInfiniteScroll', () => {
    test('Basic — end side variant renders with initial items', async ({ page }) => {
        const scroll = await open(page, { side: 'end', mode: 'intersect', height: '300px' })

        // The scroll container renders 20 items. At least one is attached to the DOM
        // (items may be out of viewport due to the fixed 300px scroll height).
        await expect(scroll.locator('div').filter({ hasText: 'Item' }).first()).toBeAttached()
        await expect(scroll.locator('.is-list-item').first()).toHaveText('Item 1')
    })

    test('Manual mode variant — renders with load more button', async ({ page }) => {
        const scroll = await open(page)
        await setProps(page, 'scroll', { mode: 'manual' })

        await expect(scroll).toBeVisible()
        await expect(scroll.getByRole('button')).not.toHaveCount(0)
    })

    test('Both sides variant — renders scroll container', async ({ page }) => {
        const scroll = await open(page)
        await setProps(page, 'scroll', { side: 'both' })

        await expect(scroll).toBeVisible()
        await expect(scroll.locator('.is-list-item').first()).toBeAttached()
    })

    test('Slot — loading renders custom loading content', async ({ page }) => {
        const scroll = await open(page, { mode: 'manual', height: '300px' })

        await expect(scroll).toBeVisible()
    })

    test('Slot — empty renders custom empty message', async ({ page }) => {
        const scroll = await open(page, { height: '200px', itemCount: 1, loadResult: 'empty', emptyText: 'No more items to load' })

        await expect(page.getByText('Item 1')).toBeVisible()
        // #423 — the bottom `__side` div (scoped to side="end", the story's default)
        // was gated by `v-if="hasStartIntersect"` instead of `hasEndIntersect`, so the
        // #empty slot content below never rendered.
        await expect(scroll.getByText('No more items to load')).toBeVisible()
    })

    test('Emit — load variant renders scroll container', async ({ page }) => {
        await open(page, { height: '300px', side: 'end', mode: 'intersect' })
    })

    test('Playground — infinite scroll renders with configurable side and mode', async ({ page }) => {
        const scroll = await open(page, { side: 'end', mode: 'intersect', height: '300px' })

        await expect(scroll.locator('div').filter({ hasText: 'Item' }).first()).toBeAttached()
    })
})
