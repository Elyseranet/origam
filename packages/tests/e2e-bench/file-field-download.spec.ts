import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * OrigamFileFieldListItem / OrigamFileFieldDragNDropItem — `downloadable`
 * (#418).
 *
 * `downloadable` and `downloadIcon` were bound by `<OrigamFileField>` onto
 * two sub-components that never DECLARED them (`grep -n download` on both
 * returned zero). No download button existed anywhere, and the public
 * `click:download` emit could not structurally fire.
 *
 * The two Variants below are a natural A/B and that is why they are used
 * rather than driving the HstCheckbox: `Events - click:remove` renders the
 * item WITHOUT `downloadable`, `Events - click:download` renders the same
 * component WITH it. The only difference between the two is the prop, so a
 * button present in one and absent in the other is the prop working — not
 * a rendering accident.
 *
 * Conventions (mirrors `file-field.spec.ts`):
 *   - `getByRole('link', { name, exact })` for variant nav, NOT getByText.
 *   - Migre de Histoire vers le banc (#1727): no iframe, locators go through `page`.
 *   - Assertions are on ABSOLUTE facts (button present / absent, accessible
 *     name non-empty), never on a mere difference between two readings.
 */

// Both Variants wrap the item in the story's padded container (the list item in a `<ul role="list">`); the item is a
// test component because its `file` prop is a `File` (#1727, G3). `downloadable` is the ONLY difference between the two.
const ITEM = (name: 'ListItem' | 'DragNDropItem', fileName: string, downloadable: boolean) =>
    instance(`test:FileField${name}Mock`, { fileName, ...(downloadable ? { downloadable: true } : {}) }, { id: 'item' })
const SCENES = {
    ListItem: (downloadable: boolean) => instance('html:ul', { role: 'list', style: 'padding: 24px; max-width: 480px; margin: 0; list-style: none;' }, {
        id: 'list', children: { default: [ITEM('ListItem', downloadable ? 'downloadable.pdf' : 'removable.pdf', downloadable)] }
    }),
    DragNDropItem: (downloadable: boolean) => ITEM('DragNDropItem', downloadable ? 'downloadable.pdf' : 'removable.pdf', downloadable)
}

const STORIES = [
    { label: 'ListItem' as const },
    { label: 'DragNDropItem' as const }
]

const DOWNLOAD_BTN = '[data-cy="file-field-item-download"]'

const open = (page: import('@playwright/test').Page, label: keyof typeof SCENES, name: string) =>
    openBench(page, SCENES[label](name === 'Events - click:download'))

for (const story of STORIES) {
    test.describe(`Origam FileField ${story.label} — downloadable (#418)`, () => {
        test.setTimeout(45000)

        test('renders a download button on the `downloadable` variant', async ({ page }) => {
            const sandbox = await open(page, story.label, 'Events - click:download')

            await expect(sandbox.locator(DOWNLOAD_BTN).first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator(DOWNLOAD_BTN)).toHaveCount(1)
        })

        test('renders NO download button when `downloadable` is absent', async ({ page }) => {
            const sandbox = await open(page, story.label, 'Events - click:remove')

            // Wait for the item itself, so an empty count cannot be "the
            // variant had not mounted yet".
            await expect(
                sandbox.locator('.origam-file-field-list-item, .origam-file-field-dragndrop-item').first()
            ).toBeVisible({ timeout: 12000 })

            await expect(sandbox.locator(DOWNLOAD_BTN)).toHaveCount(0)
        })

        test('the download button carries a non-empty accessible name', async ({ page }) => {
            const sandbox = await open(page, story.label, 'Events - click:download')
            const btn = sandbox.locator(DOWNLOAD_BTN).first()

            await expect(btn).toBeVisible({ timeout: 12000 })

            const label = await btn.getAttribute('aria-label')

            expect(label ?? '').not.toBe('')
            // The file name is interpolated into the translated label, which
            // is what distinguishes a real accessible name from a generic one.
            expect(label ?? '').toContain('downloadable.pdf')
        })

        test('the download button stays reachable and is not disabled', async ({ page }) => {
            const sandbox = await open(page, story.label, 'Events - click:download')
            const btn = sandbox.locator(DOWNLOAD_BTN).first()

            await expect(btn).toBeVisible({ timeout: 12000 })
            await expect(btn).toBeEnabled()

            // Clicking must not throw; the emit itself is asserted in the
            // unit spec (`file-field-dead-props.spec.ts`), where the payload
            // `{ file, index }` can be read directly.
            await btn.click()
            await expect(btn).toBeVisible()
        })
    })
}
