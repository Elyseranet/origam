import { expect, test } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * Lot C2 — OrigamMessages runtime probes (migrated from Histoire to the bench, #1727).
 *
 * NOTE: role is "status" (static on the root). `active` is a dead prop: toggling it has no
 * visible effect (asserted below as such). The Histoire "Dynamic" `test.fixme` had no Variant
 * behind it and is dropped here: nothing to run.
 */
const DESIGN = instance('OrigamMessages', { messages: ['Hint message.'], active: true })
const FUNCTIONAL = instance('OrigamMessages', { messages: ['First message.', 'Second message.'], active: true, tag: 'div' })
const SLOT = instance('test:MessagesCustomSlot', { messages: ['Custom rendered message'], active: true })

test.describe('OrigamMessages — default', () => {
    test('renders container with aria-live and role=status', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const container = sandbox.locator('.origam-messages').first()
        await expect(container).toBeVisible({ timeout: 8000 })

        await expect(container).toHaveAttribute('aria-live', 'polite')
        await expect(container).toHaveAttribute('role', 'status')
        await expect(container).toHaveClass(/origam-messages/)
    })

    test('renders one message item', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const container = sandbox.locator('.origam-messages').first()
        await expect(container).toBeVisible({ timeout: 8000 })

        await expect(container.locator('.origam-messages__message')).toHaveCount(1)
        await expect(container).toContainText('Hint message.')
    })
})

test.describe('OrigamMessages — active', () => {
    test('component renders whether active is true or false', async ({ page }) => {
        const sandbox = await openBench(page, FUNCTIONAL)
        const container = sandbox.locator('.origam-messages').first()
        await expect(container).toBeVisible({ timeout: 8000 })
        await expect(container.locator('.origam-messages__message')).toHaveCount(2)

        await setProps(page, 'OrigamMessages', { active: false })

        await expect(container).toBeVisible()
        await expect(container.locator('.origam-messages__message')).toHaveCount(2)
    })
})

test.describe('OrigamMessages — color', () => {
    test('color prop applies CSS color variable to container', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const container = sandbox.locator('.origam-messages').first()
        await expect(container).toBeVisible({ timeout: 8000 })

        await setProps(page, 'OrigamMessages', { color: 'danger' })

        await expect(container).toHaveAttribute('style', /color/)
    })
})

test.describe('OrigamMessages — density', () => {
    test('default density emits --density-default modifier class', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const container = sandbox.locator('.origam-messages').first()
        await expect(container).toBeVisible({ timeout: 8000 })
        await expect(container).toHaveClass(/origam-messages--density-default/)
    })

    test('changing density updates the modifier class', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const container = sandbox.locator('.origam-messages').first()
        await expect(container).toBeVisible({ timeout: 8000 })

        await setProps(page, 'OrigamMessages', { density: 'compact' })
        await expect(container).toHaveClass(/origam-messages--density-compact/)
    })
})

test.describe('OrigamMessages — slot default', () => {
    test('default slot renders custom element per message', async ({ page }) => {
        const sandbox = await openBench(page, SLOT)
        const container = sandbox.locator('.origam-messages').first()
        await expect(container).toBeVisible({ timeout: 8000 })

        const custom = container.locator('.origam-messages__message span').first()
        await expect(custom).toBeVisible()
        await expect(custom).toContainText('Custom rendered message')
    })
})
