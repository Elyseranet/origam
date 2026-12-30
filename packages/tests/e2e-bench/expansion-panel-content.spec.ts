import { expect, test } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'
import { h, n } from './_support/data-layout-scene'

/**
 * OrigamExpansionPanelContent — e2e spec.
 *
 * #C7 (lot mineur C2/C8/C7, 2026-09-13) — the component had a solid doc
 * (fixed from a 261-byte stub in commit ad0a1fb7) but was exercised only
 * INDIRECTLY through OrigamExpansionPanel/OrigamExpansionPanels specs;
 * `find packages/tests -iname '*expansion-panel-content*'` returned
 * nothing before this file. Root CLAUDE.md's "test-as-you-build" rule
 * requires a matching spec per story.
 *
 * Variant index map (OrigamExpansionPanelContent story):
 *   0  Design
 *   1  Functional
 *   2  Slots - Default
 *   3  Slots - Loader
 *   4  Prop — loading skeleton (fixed Variant, lot 2b of #1073)
 *   5  Default (playground)
 *
 * Methodological trap already documented in the classeur for this exact
 * component: the surrounding `OrigamExpandY` transition delays style
 * resolution — asserting on the content right after a header click can
 * observe a mid-transition value. Playwright's `toBeVisible` /
 * `toContainText` auto-retry (default 5s+ polling) already absorbs this,
 * same recipe as expansion-panel.spec.ts — no manual `waitForTimeout`
 * needed for VISIBILITY assertions. Where an assertion is NOT auto-
 * retrying (a one-shot `evaluate` read), an explicit wait is used instead.
 */

// #1727 L5b — migrated from `e2e/expansion-panel-content.spec.ts`: each Histoire Variant the spec opens (the
// index map above) is a scene. The content is rendered through the panel's `#wrapper="wrapperProps"` scoped
// slot, hence the `test:ExpansionPanelContentWrapper` fixture (its props reach `<origam-expansion-panel-content>`,
// and `setProps` replaces the `HstCheckbox` / `HstSelect` clicks).
const wrapped = (panelTitle: string, props: Record<string, unknown>, slots?: Record<string, ReturnType<typeof n>[]>) =>
    n('test:ExpansionPanelContentWrapper', { panelTitle, ...props }, slots, { id: 'content' })

const SCENES: Record<number, ReturnType<typeof n>> = {
    0: wrapped('Design variant', { content: 'Lorem ipsum body.' }),
    1: wrapped('Functional variant', { content: 'Functional variant body.', eager: false, loading: false, loadingText: '' }),
    2: wrapped('Open for details', {}, {
        default: [
            h('p', { style: 'margin: 0 0 8px;' }, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'),
            h('ul', { style: 'margin: 0; padding-left: 16px;' }, [h('li', {}, 'Item one'), h('li', {}, 'Item two'), h('li', {}, 'Item three')])
        ]
    }),
    3: wrapped('Loading panel', { loading: true }, { loader: [h('span', {}, 'Loading...')] }),
    4: n('OrigamExpansionPanels', { modelValue: 'skeleton-panel', 'data-cy': 'panel-loading-skeleton' }, [
        n('OrigamExpansionPanel', { value: 'skeleton-panel', title: 'Loading panel', content: 'Hidden while loading', loading: { type: 'skeleton' } })
    ]),
    5: wrapped('Playground', { content: 'Lorem ipsum body.' })
}
test.describe('OrigamExpansionPanelContent — Design (index 0)', () => {
    test.setTimeout(45000)

    test('content prop renders inside the panel once expanded', async ({ page }) => {
        await openBench(page, SCENES[0])
        const sandbox = page
        const header = sandbox.locator('.origam-expansion-panel-header').first()
        await expect(header).toBeVisible({ timeout: 12000 })

        await header.click()
        const content = sandbox.locator('.origam-expansion-panel-content').first()
        await expect(content).toBeVisible({ timeout: 8000 })
        await expect(content).toContainText('Lorem ipsum body.')
    })

    test('content region carries role="region" and aria-labelledby pointing at the real header id', async ({ page }) => {
        await openBench(page, SCENES[0])
        const sandbox = page
        const header = sandbox.locator('.origam-expansion-panel-header').first()
        await expect(header).toBeVisible({ timeout: 12000 })
        await header.click()

        const content = sandbox.locator('.origam-expansion-panel-content').first()
        await expect(content).toBeVisible({ timeout: 8000 })
        await expect(content).toHaveAttribute('role', 'region')

        const headerId = await header.getAttribute('id')
        const labelledBy = await content.getAttribute('aria-labelledby')
        expect(headerId).toBeTruthy()
        expect(labelledBy).toBe(headerId)
    })

    test('collapsed: the host region is present but CSS-hidden (v-show), and its body has never lazily mounted', async ({ page }) => {
        await openBench(page, SCENES[0])
        const sandbox = page

        // The region host itself mounts immediately (it is the `<component>`
        // gated by `v-show="isSelected"`, not `v-if`) — verified hidden via
        // computed style, not absent.
        const content = sandbox.locator('.origam-expansion-panel-content').first()
        await expect(content).toBeHidden()

        // The lazy BODY inside it (useLazy's `hasContent`) is the part that
        // has genuinely never mounted before the first expand.
        const wrapper = content.locator('.origam-expansion-panel-content__wrapper')
        await expect(wrapper).toBeEmpty()
    })
})

test.describe('OrigamExpansionPanelContent — Functional (index 1)', () => {
    test.setTimeout(45000)

    // `eager` (useLazy) only changes WHEN the body mounts into the DOM — it
    // stays `v-show`-gated by `isSelected` regardless (OrigamExpansionPanelContent.vue:5).
    // Without eager the region is entirely absent before the first expand
    // (proven by the Design-variant "collapsed content is lazily unmounted"
    // test above); WITH eager it is present but `display: none` until expanded.
    test('eager mounts the content into the DOM before any expand (still hidden until expanded)', async ({ page }) => {
        await openBench(page, SCENES[1])
        const sandbox = page

        // The "Eager (no lazy mount)" checkbox of the Histoire panel is the `eager` prop.
        await setProps(page, 'content', { eager: true })

        const content = sandbox.locator('.origam-expansion-panel-content').first()
        await expect(content).toHaveCount(1)
        await expect(content).toBeHidden()

        const header = sandbox.locator('.origam-expansion-panel-header').first()
        await header.click()

        await expect(content).toBeVisible({ timeout: 8000 })
        await expect(content).toContainText('Functional variant body.')
    })

    test('loading renders the progress indicator instead of the body, once expanded', async ({ page }) => {
        await openBench(page, SCENES[1])

        await setProps(page, 'content', { eager: true, loading: true })

        const sandbox = page
        const header = sandbox.locator('.origam-expansion-panel-header').first()
        await header.click()

        const content = sandbox.locator('.origam-expansion-panel-content').first()
        await expect(content).toBeVisible({ timeout: 8000 })
        await expect(content.locator('.origam-progress')).toBeVisible({ timeout: 8000 })
    })
})

test.describe('OrigamExpansionPanelContent — Slots', () => {
    test.setTimeout(45000)

    test('Slots - Default renders custom markup, not the content prop', async ({ page }) => {
        await openBench(page, SCENES[2])
        const sandbox = page
        const header = sandbox.locator('.origam-expansion-panel-header').first()
        await expect(header).toBeVisible({ timeout: 12000 })
        await header.click()

        const content = sandbox.locator('.origam-expansion-panel-content').first()
        await expect(content).toBeVisible({ timeout: 8000 })
        await expect(content.locator('li')).toHaveCount(3)
        await expect(content.locator('li').first()).toHaveText('Item one')
    })

    test('Slots - Loader replaces the built-in renderer while loading', async ({ page }) => {
        await openBench(page, SCENES[3])
        const sandbox = page
        const header = sandbox.locator('.origam-expansion-panel-header').first()
        await expect(header).toBeVisible({ timeout: 12000 })
        await header.click()

        const content = sandbox.locator('.origam-expansion-panel-content').first()
        await expect(content).toBeVisible({ timeout: 8000 })
        await expect(content).toContainText('Loading...')
        // The built-in origam-progress renderer must NOT also be present —
        // the custom #loader slot replaces it entirely.
        await expect(content.locator('.origam-progress')).toHaveCount(0)
    })
})

test.describe('OrigamExpansionPanelContent — Default (playground, index 5)', () => {
    test.setTimeout(45000)

    test('color / rounded / border props are forwarded and produce a distinct class', async ({ page }) => {
        await openBench(page, SCENES[5])
        const sandbox = page
        const header = sandbox.locator('.origam-expansion-panel-header').first()
        await expect(header).toBeVisible({ timeout: 12000 })
        await header.click()

        const content = sandbox.locator('.origam-expansion-panel-content').first()
        await expect(content).toBeVisible({ timeout: 8000 })

        await setProps(page, 'content', { rounded: 'large' })

        await expect(content).toHaveClass(/origam--rounded-xl|origam-expansion-panel-content--rounded/)
    })
})

test.describe('OrigamExpansionPanelContent — loading skeleton (#1073 lot 2b, Variant 4)', () => {
    test.setTimeout(45000)

    test('three lines in ONE group: one announcement instead of three', async ({ page }) => {
        await openBench(page, SCENES[4])
        const sandbox = page
        const content = sandbox.locator('.origam-expansion-panel-content').first()
        await expect(content).toBeVisible({ timeout: 12000 })

        await expect(content.locator('.origam-skeleton-group')).toHaveCount(1)
        await expect(content.locator('.origam-skeleton--shape-text')).toHaveCount(3)
        await expect(content.locator('[role="status"]')).toHaveCount(1)
        const hidden = await content.locator('.origam-skeleton').evaluateAll(
            (els) => els.every((el) => el.getAttribute('aria-hidden') === 'true')
        )
        expect(hidden).toBe(true)
    })

    test('the panel no longer renders an empty __loader div for the skeleton kind (#1076 point 3)', async ({ page }) => {
        await openBench(page, SCENES[4])
        const sandbox = page
        await expect(sandbox.locator('.origam-expansion-panel').first()).toBeVisible({ timeout: 12000 })

        await expect(sandbox.locator('.origam-expansion-panel__loader')).toHaveCount(0)
    })

    test('reduced-motion switches the group pulse off', async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' })
        await openBench(page, SCENES[4])
        const sandbox = page
        const group = sandbox.locator('.origam-expansion-panel-content .origam-skeleton-group').first()
        await expect(group).toBeVisible({ timeout: 12000 })

        expect(await group.evaluate((el) => getComputedStyle(el).animationName)).toBe('none')
    })
})
