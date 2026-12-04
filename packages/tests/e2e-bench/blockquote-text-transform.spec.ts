import { expect, test, type Locator, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * #1101 — `textTransform` (Commons passthrough prop of `ITypographyProps`)
 * must PAINT on `OrigamBlockquote`: the SCSS reads `--origam-blockquote---text-transform`.
 * Declared-but-unread was the state before this lot (`useTypography` emitted the
 * variable, nothing consumed it). Measured in a real browser — jsdom cannot
 * resolve `var()`.
 *
 * Migrated from `e2e/blockquote-text-transform.spec.ts` (#1727, L7b): the
 * `Text Transform` HstSelect of the `Design` Variant becomes `setProps`.
 */
const open = async (page: Page) => {
    await openBench(page, instance('OrigamBlockquote', {
        variant: 'default', accentColor: 'primary', align: 'left', lang: 'auto',
        author: 'Linus Torvalds', source: 'LKML, 2003', cite: 'https://lkml.org/lkml/2003/8/26/142'
    }, { id: 'subject', slotContent: 'Talk is cheap. Show me the code.' }))
    const subject = page.locator('.origam-blockquote').first()
    await expect(subject).toBeVisible()
    return subject
}

const readTransform = (subject: Locator) => subject.evaluate((el) => ({
    own: getComputedStyle(el).textTransform,
    parent: getComputedStyle(el.parentElement!).textTransform
}))

test.describe('OrigamBlockquote textTransform (#1101)', () => {
    test('default: inherits the context (no override emitted)', async ({ page }) => {
        const m = await readTransform(await open(page))

        expect(m.own).toBe(m.parent)
        expect(m.own).toBe('none')
    })

    test('textTransform changes the computed text-transform', async ({ page }) => {
        const subject = await open(page)

        await setProps(page, 'subject', { textTransform: 'uppercase' })
        await expect.poll(async () => (await readTransform(subject)).own).toBe('uppercase')

        await setProps(page, 'subject', { textTransform: 'capitalize' })
        await expect.poll(async () => (await readTransform(subject)).own).toBe('capitalize')
    })
})
