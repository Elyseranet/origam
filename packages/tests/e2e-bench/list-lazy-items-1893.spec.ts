import { expect, test } from '@playwright/test'
import { openBench } from './_support/bench'
import { h, n } from './_support/data-layout-scene'

/**
 * #1893 — OrigamList loads its `items` renderer (OrigamListChildren: rows, groups, subheaders)
 * lazily. The bench host imports every component, so it cannot observe the skipped chunk (that is
 * measured on a minimal Vite build, see the PR); this spec pins that both list shapes still work.
 */
const GROUPED = [
    { type: 'group', title: 'Category A', value: 'a', children: [ { title: 'Item A-1' }, { title: 'Item A-2' } ] },
    { type: 'item', title: 'Plain row' }
]

test.describe('OrigamList — lazy items renderer (#1893)', () => {
    test('a slot list renders its children', async ({ page }) => {
        await openBench(page, n('OrigamList', { tag: 'ul' }, [ h('li', {}, 'one'), h('li', {}, 'two') ]), true)
        await expect(page.locator('ul.origam-list li')).toHaveCount(2)
    })

    test('an `items` list renders its rows', async ({ page }) => {
        await openBench(page, n('OrigamList', { items: GROUPED }), true)
        await expect(page.locator('.origam-list-item').first()).toBeVisible({ timeout: 12000 })
    })

    test('a group of an `items` list opens and closes', async ({ page }) => {
        await openBench(page, n('OrigamList', { items: GROUPED }), true)
        const header = page.locator('.origam-list-group .origam-list-item').first()
        await expect(header).toBeVisible({ timeout: 12000 })
        const child = page.getByText('Item A-1')
        await expect(child).toBeHidden()
        await header.click()
        await expect(child).toBeVisible()
        await header.click()
        await expect(child).toBeHidden()
    })
})
