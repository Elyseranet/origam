import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * #1727 L6 — `?bench=quiet` attaches no emit listener. The normal bench listens to every
 * declared emit, and `OrigamListItem` reads `attrs.onClick`: with a listener it renders as
 * a link and a `role=option`, without one as the `role=listitem` a Histoire story renders.
 * That difference alone made 8 list/number-field a11y verdicts disagree with Histoire's.
 */
const list = instance('OrigamList', {}, { id: 'list', children: { default: [instance('OrigamListItem', { title: 'One' }, { id: 'item' })] } })

test.describe('bench — quiet mode', () => {
    test('quiet: the list item is a plain listitem, no emit listener', async ({ page }) => {
        await openBench(page, list, true)

        await expect(page.locator('[data-playground-instance="item"]')).toHaveAttribute('role', 'listitem')
        await expect(page.locator('[data-playground-instance="list"]')).toHaveAttribute('role', 'list')
    })

    test('default: the emit log attaches listeners, the same item becomes an option', async ({ page }) => {
        await openBench(page, list)

        await expect(page.locator('[data-playground-instance="item"]')).toHaveAttribute('role', 'option')
    })
})
