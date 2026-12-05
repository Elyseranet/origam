import { expect, test, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * Lot B3 — Window / Slide / VirtualScroll runtime probes.
 *
 * Consolidated spec for the 5 components; each test asserts a single runtime
 * property.
 *
 * Migrated from `e2e/scroll.spec.ts` (#1727, L7b): one scene per Variant, the
 * `Continuous` / `Disabled (item 1)` HstCheckboxes become `setProps`, the scoped
 * `#item` / `#renderless` slots live in the `test:VirtualScrollRows` /
 * `test:VirtualScrollItemRenderless` fixtures.
 */
const HOST_STYLE = 'width: 100%; height: 180px; border: 1px solid rgba(0, 0, 0, 0.12); border-radius: 6px'

const slides = (count: number) => Array.from({ length: count }, (_, i) => instance('OrigamWindowItem', { value: i + 1 }, {
    id: `item-${i + 1}`,
    children: { default: [instance('html:div', { style: 'width: 100%; height: 100%' }, { id: `slide-${i + 1}`, slotContent: `Slide ${i + 1}` })] }
}))

const windowScene = (props: Record<string, unknown>, count = 3) =>
    instance('html:div', {}, { id: 'shell', children: { default: [instance('OrigamWindow', { style: HOST_STYLE, ...props }, { id: 'window', children: { default: slides(count) } })] } })

const pageErrors = (page: Page): string[] => {
    const errors: string[] = []
    page.on('pageerror', err => errors.push(err.message))
    return errors
}

// ─── OrigamWindow ──────────────────────────────────────────────────────────

test.describe('OrigamWindow', () => {
    test('default — host renders the window root', async ({ page }) => {
        await openBench(page, windowScene({ direction: 'horizontal', continuous: false, reverse: false, showArrows: true, touch: true, mandatory: true, tag: 'div', modelValue: 1 }, 4))
        await expect(page.locator('.origam-window').first()).toBeVisible()
    })

    test('continuous variant mounts without throwing', async ({ page }) => {
        const errors = pageErrors(page)
        // `continuous` is a CONTROL on "Functional" (pinned false by its init-state):
        // it is switched ON explicitly, on the mounted instance.
        await openBench(page, windowScene({ modelValue: 1, continuous: false, reverse: false, touch: true, disabled: false, mandatory: true, tag: 'div', showArrows: true }))
        await setProps(page, 'window', { continuous: true })
        await expect(page.locator('.origam-window').first()).toBeVisible()
        expect(errors).toEqual([])
    })

    test('show arrows variant mounts the window root', async ({ page }) => {
        // `showArrows: true` is pinned by the "Design" Variant's init-state.
        await openBench(page, windowScene({ direction: 'horizontal', showArrows: true, modelValue: 1 }))
        await expect(page.locator('.origam-window').first()).toBeVisible()
    })
})

// ─── OrigamWindowItem ──────────────────────────────────────────────────────

test.describe('OrigamWindowItem', () => {
    test('default — item renders inside its parent window', async ({ page }) => {
        await openBench(page, windowScene({ modelValue: 1 }))
        await expect(page.locator('.origam-window').first()).toBeVisible()
        await expect(page.locator('.origam-window-item').first()).toBeAttached()
    })

    test('disabled variant mounts without throwing', async ({ page }) => {
        const errors = pageErrors(page)
        // `disabled` is a control on "Functional", pinned false: it is flipped on the
        // first item so the test still means what its name says.
        await openBench(page, windowScene({ modelValue: 1 }))
        await setProps(page, 'item-1', { disabled: true })
        await expect(page.locator('.origam-window').first()).toBeVisible()
        expect(errors).toEqual([])
    })
})

// ─── OrigamSlideGroup ──────────────────────────────────────────────────────

const slideGroupScene = () => instance('html:div', {}, {
    id: 'shell',
    children: {
        default: [instance('OrigamSlideGroup', {
            direction: 'horizontal', showArrows: 'always', centerActive: false, tag: 'div', disabled: false, multiple: false, mandatory: false,
            style: 'width: 100%; max-width: 480px; border: 1px solid rgba(0, 0, 0, 0.12); border-radius: 6px; padding: 8px'
        }, {
            id: 'group',
            children: {
                default: Array.from({ length: 20 }, (_, i) => instance('html:div', {
                    class: 'story-tag', style: 'flex: 0 0 auto; padding: 8px 14px; margin: 0 6px; white-space: nowrap'
                }, { id: `tag-${i + 1}`, slotContent: `Tag ${i + 1}` }))
            }
        })]
    }
})

test.describe('OrigamSlideGroup', () => {
    test('default — group renders with a horizontally-scrollable container', async ({ page }) => {
        await openBench(page, slideGroupScene())
        const group = page.locator('.origam-slide-group').first()
        await expect(group).toBeVisible()

        // Container must allow horizontal scroll (auto or scroll).
        const container = page.locator('.origam-slide-group__container').first()
        await expect(container).toBeAttached()
        const overflow = await container.evaluate(el => getComputedStyle(el).overflowX)
        expect(['auto', 'scroll']).toContain(overflow)
    })

    test('horizontal variant: scrollLeft can shift on scroll-overflow', async ({ page }) => {
        await openBench(page, slideGroupScene())
        const container = page.locator('.origam-slide-group__container').first()
        await expect(container).toBeAttached()

        const result = await container.evaluate((el) => {
            const max = (el as HTMLElement).scrollWidth - (el as HTMLElement).clientWidth
            const initial = (el as HTMLElement).scrollLeft
            ;(el as HTMLElement).scrollLeft = max
            return { initial, after: (el as HTMLElement).scrollLeft, max }
        })
        // 20 tags in a 480px host overflow: the guard of the Histoire version
        // (`if (max > 0)`) would have let a broken container pass silently.
        expect(result.max).toBeGreaterThan(0)
        expect(result.after).toBeGreaterThan(result.initial)
    })

    test('direction class swap toggles flex-direction', async ({ page }) => {
        await openBench(page, slideGroupScene())
        const group = page.locator('.origam-slide-group').first()
        await expect(group).toBeVisible()

        const horizontal = await group.evaluate((el) => {
            el.classList.remove('origam-slide-group--vertical')
            el.classList.add('origam-slide-group--horizontal')
            return getComputedStyle(el).flexDirection
        })
        const vertical = await group.evaluate((el) => {
            el.classList.remove('origam-slide-group--horizontal')
            el.classList.add('origam-slide-group--vertical')
            return getComputedStyle(el).flexDirection
        })
        // The two flex-directions must differ.
        expect(horizontal).not.toBe(vertical)
    })
})

// ─── OrigamVirtualScroll ───────────────────────────────────────────────────

const openVirtualScroll = async (page: Page, props: Record<string, unknown>) => {
    await openBench(page, instance('test:VirtualScrollRows', props, { id: 'vs' }))
    const vs = page.locator('.origam-virtual-scroll').first()
    await expect(vs).toBeVisible()
    return vs
}

test.describe('OrigamVirtualScroll', () => {
    test('default — only a small subset of items is mounted at once', async ({ page }) => {
        await openVirtualScroll(page, { itemHeight: 48, height: 320, rowCount: 1000 })

        const itemCount = await page.locator('.origam-virtual-scroll__item').count()
        // The whole point of virtualization: never render more than ~100 items even
        // if the source list is huge.
        expect(itemCount).toBeLessThan(100)
        expect(itemCount).toBeGreaterThan(0)
    })

    test('scroll position changes the rendered window', async ({ page }) => {
        const vs = await openVirtualScroll(page, { itemHeight: 48, height: 320, rowCount: 1000 })

        const firstRows = () => page.locator('.origam-virtual-scroll__item').evaluateAll(els =>
            els.map(el => (el.textContent || '').trim()).slice(0, 5).join('|')
        )
        const before = await firstRows()

        // The scroll viewport is the root OR a child `__container`: scroll whichever overflows.
        await vs.evaluate((root) => {
            const candidates = [root, root.querySelector('.origam-virtual-scroll__container')].filter(Boolean) as HTMLElement[]
            for (const el of candidates) {
                if (el.scrollHeight > el.clientHeight) el.scrollTop = el.scrollHeight - el.clientHeight
            }
        })

        await expect.poll(firstRows).not.toBe(before)
    })

    test('item height variant mounts without throwing', async ({ page }) => {
        const errors = pageErrors(page)
        // `itemHeight: 48` is pinned by the "Design" Variant's init-state.
        await openVirtualScroll(page, { itemHeight: 48, height: 320, rowCount: 200 })
        expect(errors).toEqual([])
    })
})

// ─── OrigamVirtualScrollItem ───────────────────────────────────────────────

test.describe('OrigamVirtualScrollItem', () => {
    test('default — item renders inside the virtual-scroll host', async ({ page }) => {
        await openBench(page, instance('test:VirtualScrollItemDefault', {}, { id: 'item' }))
        await expect(page.locator('.origam-virtual-scroll-item, .origam-virtual-scroll__item').first()).toBeVisible()
    })

    test('renderless variant mounts without throwing', async ({ page }) => {
        const errors = pageErrors(page)
        await openBench(page, instance('test:VirtualScrollItemRenderless', {}, { id: 'item' }))
        // renderless = no wrapper: the consumer's own element is the one that is observed
        await expect(page.locator('[data-cy="renderless-card"]')).toBeVisible()
        expect(errors).toEqual([])
    })
})
