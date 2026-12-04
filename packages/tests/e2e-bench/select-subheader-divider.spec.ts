import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * #1426 — subheader / divider rows of `<OrigamSelect>` are not options and the
 * keyboard skips them.
 *
 * Migrated from `e2e/select-subheader-divider.spec.ts` (#1727). The Histoire
 * Variant 31 « Items - subheader / divider » becomes this scene. Its
 * `data-cy="select-grouped-items"` was a STORY-owned attribute: a scene
 * carries it as an ordinary prop, which Vue falls through onto the root
 * exactly as the story's template did.
 */
const GROUPED = instance('OrigamSelect', {
    items: [
        { type: 'subheader', title: 'Automatic' },
        { value: 'linkedin', title: 'LinkedIn' },
        { value: 'bluesky', title: 'Bluesky' },
        { type: 'divider' },
        { type: 'subheader', title: 'Manual' },
        { value: 'instagram', title: 'Instagram' }
    ],
    label: 'Networks',
    'data-cy': 'select-grouped-items'
})

test.describe('OrigamSelect — subheader / divider (#1426)', () => {
    test('structure rows are not options and the keyboard skips them', async ({ page }) => {
        const sandbox = await openBench(page, GROUPED)
        const select = sandbox.locator('[data-cy="select-grouped-items"]').first()
        await select.locator('.origam-field').click()

        const options = sandbox.locator('[role="option"]')
        await expect(options).toHaveText(['LinkedIn', 'Bluesky', 'Instagram'])
        await expect(sandbox.locator('.origam-list-subheader')).toHaveCount(2)

        const input = select.locator('input')
        const activeText = async () => {
            const id = await input.getAttribute('aria-activedescendant')
            return sandbox.locator(`[id="${id}"]`).innerText()
        }
        await input.press('ArrowDown')
        expect(await activeText()).toBe('LinkedIn')
        await input.press('ArrowDown')
        await input.press('ArrowDown')
        expect(await activeText()).toBe('Instagram')
        await input.press('ArrowDown')
        expect(await activeText()).toBe('LinkedIn')
        await input.press('End')
        expect(await activeText()).toBe('Instagram')
    })
})
