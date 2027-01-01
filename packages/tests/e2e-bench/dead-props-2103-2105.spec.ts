import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

// #2103 — showCurrentPage was inverted
for (const [label, props, shown] of [['unset', {}, 1], ['true', { showCurrentPage: true }, 1], ['false', { showCurrentPage: false }, 0]] as const) {
    test(`OrigamDataTable — showCurrentPage ${label}`, async ({ page }) => {
        const items = Array.from({ length: 40 }, (_, i) => ({ name: 'n' + i }))
        await openBench(page, instance('OrigamDataTable', { headers: [{ key: 'name', title: 'Name' }], items, itemsPerPage: 10, ...props }), true)
        const pagination = page.locator('.origam-data-table-footer__pagination')
        await expect(pagination.getByRole('button', { name: /next page/i })).toBeVisible()
        await expect(pagination.getByRole('button').filter({ hasText: /^1$/ })).toHaveCount(shown)
    })
}

// #2104 — side content follows the answer of the load
test('OrigamInfiniteScroll — error, retry, empty, reset', async ({ page }) => {
    await openBench(page, instance('test:InfiniteScrollStatus'), true)
    const end = page.locator('.origam-infinite-scroll__side').last()
    const more = end.getByRole('button', { name: 'Load more' })
    await expect(end).toHaveText('Load more')

    await more.click()
    await expect(end.locator('[data-cy="load-error"]')).toBeVisible()
    await expect(end).not.toContainText('No more')
    await more.click()
    // the spinner has no text: wait for it to leave, a click during a load is ignored
    await expect(end.locator('[data-cy="load-error"]')).toHaveCount(0)
    await expect(end.getByRole('progressbar')).toHaveCount(0)
    await expect(end).toHaveText('Load more')
    await more.click()
    await expect(end).toHaveText('No more')
    await expect(end).toHaveAttribute('aria-live', 'polite')
    await page.locator('[data-cy="reset"]').click()
    await expect(end).toHaveText('Load more')
})

// #2105 — the list relays lines to its items
test('OrigamList — lines clamps the items subtitle', async ({ page }) => {
    const long = 'lorem ipsum dolor sit amet '.repeat(20)
    const rows = { children: { default: [instance('OrigamListItem', { title: 'Title', subtitle: long })] } }
    const subtitle = page.locator('.origam-list-item__subtitle')

    await openBench(page, instance('OrigamList', { width: 300 }, rows), true)
    await expect(subtitle).toHaveCSS('-webkit-line-clamp', 'none')
    await openBench(page, instance('OrigamList', { width: 300, lines: 'two' }, rows), true)
    await expect(subtitle).toHaveCSS('-webkit-line-clamp', '2')
})

// #2105 — and expandIcon / collapseIcon to its groups
test('OrigamList — expandIcon and collapseIcon reach the group', async ({ page }) => {
    const items = [{ title: 'parent', children: [{ title: 'child' }] }]
    await openBench(page, instance('OrigamList', { items, expandIcon: 'mdi:mdi-star', collapseIcon: 'mdi:mdi-heart' }), true)
    const icon = page.locator('.origam-list-group .origam-icon').first()
    await expect(icon).toHaveClass(/mdi-star/)
    await page.getByText('parent').click()
    await expect(icon).toHaveClass(/mdi-heart/)
})
