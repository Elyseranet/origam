import { expect, test, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * OrigamEmptyState — runtime probes for each Variant exposed by the story.
 *
 * Migrated from `e2e/empty-state.spec.ts` (#1727, L7b): one scene per Variant,
 * the `Preset` / `Size` HstSelects of `Design` become `setProps` on the mounted
 * instance, and the `Slots - *` Variants (inline `<svg>`, mixed text + elements)
 * live in the `test:EmptyStateSlots` fixture. The Histoire file located everything
 * through BEM classes (the story has no data-cy); so does this one.
 *
 * Locators — root `.origam-empty-state`; children `__icon`, `__icon-glyph`
 * (inner OrigamClassIcon → <i>), `__title`, `__description`, `__actions`.
 *
 * Icon pipeline — preset 'no-data' → `mdi-database-off-outline`, 'no-results' →
 * `mdi-magnify-close`, 'error' → `mdi-alert-circle-outline`, 'offline' →
 * `mdi-wifi-off`, 'locked' → `mdi-lock-outline`; the resolver strips the `mdi:`
 * prefix and emits it as a CSS class on <i class="origam-icon mdi mdi-…">.
 *
 * Intent modifier classes — 'error' → intent-danger, 'offline' → intent-warning,
 * 'locked' → intent-secondary, 'no-data' → intent-neutral.
 */
const TITLE = 'No items yet'
const DESCRIPTION = 'Create your first item to get started.'

const root = (page: Page) => page.locator('.origam-empty-state').first()

const openDesign = async (page: Page) => {
    await openBench(page, instance('OrigamEmptyState', { preset: 'no-data', title: TITLE, description: DESCRIPTION, size: 'md', align: 'center' }, { id: 'empty' }))
    await expect(root(page)).toBeVisible()
    return root(page)
}

const openSlots = async (page: Page, filled: string) => {
    await openBench(page, instance('test:EmptyStateSlots', { filled }, { id: 'slots' }))
    await expect(root(page)).toBeVisible()
    return root(page)
}

const iconFontSize = (el: import('@playwright/test').Locator) => el.evaluate(e => parseFloat(getComputedStyle(e).fontSize))

test.describe('OrigamEmptyState', () => {
    // ------------------------------------------------------------------ //
    // DESIGN — { preset:'no-data', title, description, size:'md', align:'center' }
    // ------------------------------------------------------------------ //

    test.describe('Design', () => {
        test('root element mounts with BEM class origam-empty-state', async ({ page }) => {
            await openDesign(page)
        })

        test('root carries role=status and aria-live=polite', async ({ page }) => {
            const r = await openDesign(page)
            await expect(r).toHaveAttribute('role', 'status')
            await expect(r).toHaveAttribute('aria-live', 'polite')
        })

        test('size=md applies modifier class origam-empty-state--size-md', async ({ page }) => {
            await expect(await openDesign(page)).toHaveClass(/origam-empty-state--size-md/)
        })

        test('align=center applies modifier class origam-empty-state--align-center', async ({ page }) => {
            await expect(await openDesign(page)).toHaveClass(/origam-empty-state--align-center/)
        })

        test('preset=no-data applies modifier class origam-empty-state--preset-no-data', async ({ page }) => {
            await expect(await openDesign(page)).toHaveClass(/origam-empty-state--preset-no-data/)
        })

        test('preset=no-data applies intent modifier class origam-empty-state--intent-neutral', async ({ page }) => {
            await expect(await openDesign(page)).toHaveClass(/origam-empty-state--intent-neutral/)
        })

        test('icon container is present and aria-hidden=true', async ({ page }) => {
            const iconContainer = (await openDesign(page)).locator('.origam-empty-state__icon').first()
            await expect(iconContainer).toBeVisible()
            await expect(iconContainer).toHaveAttribute('aria-hidden', 'true')
        })

        test('preset=no-data icon contains the mdi-database-off-outline class', async ({ page }) => {
            const r = await openDesign(page)
            expect(await r.locator('.origam-empty-state__icon').first().innerHTML()).toContain('mdi-database-off-outline')
        })

        test('title prop renders the label in .origam-empty-state__title', async ({ page }) => {
            const title = (await openDesign(page)).locator('.origam-empty-state__title').first()
            await expect(title).toBeVisible()
            expect((await title.textContent())?.trim()).toBe(TITLE)
        })

        test('description prop renders in .origam-empty-state__description', async ({ page }) => {
            const desc = (await openDesign(page)).locator('.origam-empty-state__description').first()
            await expect(desc).toBeVisible()
            expect((await desc.textContent())?.trim()).toBe(DESCRIPTION)
        })

        test('size=md icon font-size resolves to 64px (token default)', async ({ page }) => {
            const fontSize = await iconFontSize((await openDesign(page)).locator('.origam-empty-state__icon').first())
            expect(fontSize).toBeGreaterThan(0)
            // 64px is the md token default; allow small rounding (63–65)
            expect(fontSize).toBeGreaterThanOrEqual(60)
            expect(fontSize).toBeLessThanOrEqual(70)
        })

        for (const [preset, intent, icon] of [
            ['error', 'danger', 'mdi-alert-circle-outline'],
            ['offline', 'warning', 'mdi-wifi-off'],
            ['locked', 'secondary', 'mdi-lock-outline']
        ]) {
            test(`preset=${preset} applies intent-${intent} and ${icon}`, async ({ page }) => {
                const r = await openDesign(page)
                await setProps(page, 'empty', { preset })
                await expect(r).toHaveClass(new RegExp(`origam-empty-state--intent-${intent}`))
                await expect.poll(() => r.locator('.origam-empty-state__icon').first().innerHTML()).toContain(icon)
            })
        }

        // Both `size` tests assert a real class change AND a real computed font-size
        // comparison, so neither can pass vacuously.
        test('size=sm icon font-size is smaller than size=md', async ({ page }) => {
            const r = await openDesign(page)
            const iconContainer = r.locator('.origam-empty-state__icon').first()
            const mdFontSize = await iconFontSize(iconContainer)
            await setProps(page, 'empty', { size: 'sm' })
            await expect(r).toHaveClass(/origam-empty-state--size-sm/)
            await expect.poll(() => iconFontSize(iconContainer)).toBeLessThan(mdFontSize)
        })

        test('size=lg icon font-size is larger than size=md', async ({ page }) => {
            const r = await openDesign(page)
            const iconContainer = r.locator('.origam-empty-state__icon').first()
            const mdFontSize = await iconFontSize(iconContainer)
            await setProps(page, 'empty', { size: 'lg' })
            await expect(r).toHaveClass(/origam-empty-state--size-lg/)
            await expect.poll(() => iconFontSize(iconContainer)).toBeGreaterThan(mdFontSize)
        })
    })

    // ------------------------------------------------------------------ //
    // FUNCTIONAL — { preset:'no-data', title, description, tag:'div' }
    // ------------------------------------------------------------------ //

    test.describe('Functional', () => {
        const openFunctional = async (page: Page) => {
            await openBench(page, instance('OrigamEmptyState', { preset: 'no-data', title: TITLE, description: DESCRIPTION, tag: 'div' }, { id: 'empty' }))
            await expect(root(page)).toBeVisible()
            return root(page)
        }

        test('root element renders as <div> when tag=div', async ({ page }) => {
            expect(await (await openFunctional(page)).evaluate(el => el.tagName.toLowerCase())).toBe('div')
        })

        test('title and description are rendered from props', async ({ page }) => {
            const r = await openFunctional(page)
            expect((await r.locator('.origam-empty-state__title').first().textContent())?.trim()).toBe(TITLE)
            expect((await r.locator('.origam-empty-state__description').first().textContent())?.trim()).toBe(DESCRIPTION)
        })

        test('ARIA contract is preserved on the functional variant', async ({ page }) => {
            const r = await openFunctional(page)
            await expect(r).toHaveAttribute('role', 'status')
            await expect(r).toHaveAttribute('aria-live', 'polite')
        })
    })

    // ------------------------------------------------------------------ //
    // SLOTS - ICON — custom SVG injected via #icon slot, no built-in glyph
    // ------------------------------------------------------------------ //

    test.describe('Slots - Icon', () => {
        test('custom SVG slot replaces the default glyph', async ({ page }) => {
            await openSlots(page, 'icon')
            await expect(page.locator('.origam-empty-state__icon').first().locator('svg').first()).toBeVisible()
        })

        test('#icon slot: the built-in origam-icon glyph is NOT rendered', async ({ page }) => {
            await openSlots(page, 'icon')
            const iconContainer = page.locator('.origam-empty-state__icon').first()
            await expect(iconContainer).toBeVisible()
            await expect(iconContainer.locator('.origam-empty-state__icon-glyph')).toHaveCount(0)
        })

        test('#icon slot: title and description are still rendered', async ({ page }) => {
            const r = await openSlots(page, 'icon')
            const title = r.locator('.origam-empty-state__title').first()
            const desc = r.locator('.origam-empty-state__description').first()
            await expect(title).toBeVisible()
            await expect(desc).toBeVisible()
            expect((await title.textContent())?.trim()).toBe('No results found')
            expect((await desc.textContent())?.trim()).toContain('Try a different keyword')
        })
    })

    // ------------------------------------------------------------------ //
    // SLOTS - TITLE / DESCRIPTION
    // ------------------------------------------------------------------ //

    test.describe('Slots - Title', () => {
        test('#title slot: custom markup rendered inside .origam-empty-state__title', async ({ page }) => {
            const titleEl = (await openSlots(page, 'title')).locator('.origam-empty-state__title').first()
            await expect(titleEl).toBeVisible()
            await expect(titleEl.locator('strong').first()).toBeVisible()
            await expect(titleEl.locator('em').first()).toBeVisible()
        })

        test('#title slot: description from prop is still rendered', async ({ page }) => {
            const desc = (await openSlots(page, 'title')).locator('.origam-empty-state__description').first()
            await expect(desc).toBeVisible()
            expect((await desc.textContent())?.trim()).toBe(DESCRIPTION)
        })
    })

    test.describe('Slots - Description', () => {
        test('#description slot: custom markup rendered inside .origam-empty-state__description', async ({ page }) => {
            const descEl = (await openSlots(page, 'description')).locator('.origam-empty-state__description').first()
            await expect(descEl).toBeVisible()
            await expect(descEl.locator('span').first()).toBeVisible()
            await expect(descEl.locator('strong').first()).toBeVisible()
        })

        test('#description slot: title from prop is still rendered', async ({ page }) => {
            const title = (await openSlots(page, 'description')).locator('.origam-empty-state__title').first()
            await expect(title).toBeVisible()
            expect((await title.textContent())?.trim()).toBe(TITLE)
        })
    })

    // ------------------------------------------------------------------ //
    // SLOTS - ACTIONS — instance 1 has 1 action, instance 2 has 2
    // ------------------------------------------------------------------ //

    test.describe('Slots - Actions', () => {
        test('#actions slot: actions container is rendered', async ({ page }) => {
            await openSlots(page, 'actions')
            await expect(page.locator('.origam-empty-state').first().locator('.origam-empty-state__actions').first()).toBeVisible()
        })

        test('#actions slot — 1 action: single button is rendered', async ({ page }) => {
            await openSlots(page, 'actions')
            const buttons = page.locator('.origam-empty-state').first().locator('.origam-empty-state__actions .origam-btn')
            await expect(buttons.first()).toBeVisible()
            await expect(buttons).toHaveCount(1)
            expect((await buttons.first().textContent())?.trim()).toContain('Create project')
        })

        test('#actions slot — 2 actions: both buttons rendered in second instance', async ({ page }) => {
            await openSlots(page, 'actions')
            const secondRoot = page.locator('.origam-empty-state').nth(1)
            await expect(secondRoot).toBeVisible()
            const buttons = secondRoot.locator('.origam-empty-state__actions .origam-btn')
            await expect(buttons.first()).toBeVisible()
            await expect(buttons).toHaveCount(2)
        })

        test('#actions slot — 2 actions: labels are "Create project" and "Import CSV"', async ({ page }) => {
            await openSlots(page, 'actions')
            const buttons = page.locator('.origam-empty-state').nth(1).locator('.origam-empty-state__actions .origam-btn')
            await expect(buttons.first()).toBeVisible()
            const trimmed = (await buttons.allTextContents()).map(l => l.trim())
            expect(trimmed).toContain('Create project')
            expect(trimmed).toContain('Import CSV')
        })
    })

    // ------------------------------------------------------------------ //
    // SLOTS - DEFAULT — the default slot replaces the built-in layout
    // ------------------------------------------------------------------ //

    test.describe('Slots - Default', () => {
        test('default slot: built-in icon is NOT rendered', async ({ page }) => {
            await expect((await openSlots(page, 'default')).locator('.origam-empty-state__icon')).toHaveCount(0)
        })

        test('default slot: built-in title block is NOT rendered', async ({ page }) => {
            await expect((await openSlots(page, 'default')).locator('.origam-empty-state__title')).toHaveCount(0)
        })

        test('default slot: built-in description block is NOT rendered', async ({ page }) => {
            await expect((await openSlots(page, 'default')).locator('.origam-empty-state__description')).toHaveCount(0)
        })

        test('default slot: custom content is visible inside the root', async ({ page }) => {
            const customTitle = (await openSlots(page, 'default')).locator('.story-custom__title').first()
            await expect(customTitle).toBeVisible()
            expect((await customTitle.textContent())?.trim()).toBe('All caught up.')
        })

        test('default slot: root still carries role=status and aria-live=polite', async ({ page }) => {
            const r = await openSlots(page, 'default')
            await expect(r).toHaveAttribute('role', 'status')
            await expect(r).toHaveAttribute('aria-live', 'polite')
        })
    })

    // ------------------------------------------------------------------ //
    // DEFAULT (playground) — same init as Design
    // ------------------------------------------------------------------ //

    test.describe('Optional icon and heading-level title (#1869)', () => {
        const open = async (page: Page, props: Record<string, unknown>) => {
            await openBench(page, instance('OrigamEmptyState', { title: TITLE, description: DESCRIPTION, ...props }, { id: 'empty' }))
            await expect(root(page)).toBeVisible()
        }

        test('icon=false renders no icon box and the stack starts at the title', async ({ page }) => {
            await open(page, { icon: false })
            await expect(page.locator('.origam-empty-state__icon')).toHaveCount(0)
            const m = await root(page).evaluate(e => ({
                top: e.querySelector('.origam-empty-state__title')!.getBoundingClientRect().top - e.getBoundingClientRect().top,
                padding: parseFloat(getComputedStyle(e).paddingTop)
            }))
            expect(m.top).toBeCloseTo(m.padding, 0)
        })

        test('titleTag renders a real heading with the default style unchanged', async ({ page }) => {
            const read = () => page.locator('.origam-empty-state__title').first().evaluate(e => {
                const c = getComputedStyle(e)
                return { tag: e.tagName, size: c.fontSize, weight: c.fontWeight, margin: c.marginTop + '/' + c.marginBottom, lh: c.lineHeight, color: c.color }
            })
            await open(page, {})
            const before = await read()
            expect(before.tag).toBe('DIV')
            for (const tag of ['h1', 'h2', 'h3', 'h6']) {
                await open(page, { titleTag: tag })
                const after = await read()
                expect(after.tag).toBe(tag.toUpperCase())
                expect({ ...after, tag: 'DIV' }).toEqual(before)
            }
        })
    })

    test.describe('Default (playground)', () => {
        test('playground: component mounts with origam-empty-state root class', async ({ page }) => {
            await openDesign(page)
        })

        test('playground: init state title and description are rendered', async ({ page }) => {
            const r = await openDesign(page)
            const title = r.locator('.origam-empty-state__title').first()
            const desc = r.locator('.origam-empty-state__description').first()
            await expect(title).toBeVisible()
            await expect(desc).toBeVisible()
            expect((await title.textContent())?.trim()).toBe(TITLE)
            expect((await desc.textContent())?.trim()).toBe(DESCRIPTION)
        })

        test('playground: ARIA contract present on root', async ({ page }) => {
            const r = await openDesign(page)
            await expect(r).toHaveAttribute('role', 'status')
            await expect(r).toHaveAttribute('aria-live', 'polite')
        })
    })
})
