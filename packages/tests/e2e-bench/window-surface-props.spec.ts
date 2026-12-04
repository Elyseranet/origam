import { expect, test, type Locator, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * OrigamWindow — surface props (rounded/border/elevation/padding/margin).
 *
 * The unit spec (`packages/tests/TU/components/Window/window-surface-props.spec.ts`)
 * proves the classes toggle correctly under jsdom; this file proves the CSS
 * actually PAINTS in a real browser, since jsdom's getComputedStyle never
 * resolves `var()`.
 *
 * Migrated from `e2e/window-surface-props.spec.ts` (#1727, L7b): the `Rounded` /
 * `Border` / `Elevation` HstSelects and the `Padding` / `Margin` HstTexts of the
 * `Design` Variant become `setProps` on the mounted instance, with the value each
 * label stood for in `packages/stories/const/{rounded,border,elevation}.const.ts`.
 */
const open = async (page: Page): Promise<Locator> => {
    await openBench(page, instance('html:div', {}, {
        id: 'shell',
        children: {
            default: [instance('OrigamWindow', {
                modelValue: 1,
                'aria-label': 'Design window demo',
                direction: 'horizontal',
                showArrows: true,
                nextIcon: 'mdi:mdi-chevron-right',
                prevIcon: 'mdi:mdi-chevron-left',
                style: 'width: 100%; height: 180px; background-color: rgba(0, 0, 0, 0.03)'
            }, {
                id: 'window',
                children: {
                    default: [1, 2, 3].map(n => instance('OrigamWindowItem', { value: n }, {
                        id: `item-${n}`,
                        children: { default: [instance('html:div', { style: 'width: 100%; height: 100%' }, { id: `slide-${n}`, slotContent: `Slide ${n}` })] }
                    }))
                }
            })]
        }
    }))
    const root = page.locator('.origam-window').first()
    await expect(root).toBeVisible()
    return root
}

test.describe('OrigamWindow — surface props paint in a real browser', () => {
    test('rounded paints a visible border-radius', async ({ page }) => {
        const root = await open(page)
        const before = await root.evaluate((el) => getComputedStyle(el).borderRadius)

        await setProps(page, 'window', { rounded: 'large' })

        await expect.poll(() => root.evaluate((el) => getComputedStyle(el).borderRadius)).not.toBe(before)
        expect(parseFloat(await root.evaluate((el) => getComputedStyle(el).borderRadius))).toBeGreaterThan(0)
    })

    test('border width prop actually changes the rendered border (not masked by the demo frame)', async ({ page }) => {
        const root = await open(page)
        const before = await root.evaluate((el) => parseFloat(getComputedStyle(el).borderTopWidth))

        await setProps(page, 'window', { border: 8 })

        await expect.poll(() => root.evaluate((el) => parseFloat(getComputedStyle(el).borderTopWidth))).toBe(8)
        expect(before).not.toBe(8)
    })

    test('elevation paints a box-shadow', async ({ page }) => {
        const root = await open(page)
        const before = await root.evaluate((el) => getComputedStyle(el).boxShadow)

        await setProps(page, 'window', { elevation: 8 })

        await expect.poll(() => root.evaluate((el) => getComputedStyle(el).boxShadow)).not.toBe(before)
        expect(await root.evaluate((el) => getComputedStyle(el).boxShadow)).not.toBe('none')
    })

    test('padding paints a real inset', async ({ page }) => {
        const root = await open(page)

        await setProps(page, 'window', { padding: '24px' })

        await expect.poll(() => root.evaluate((el) => getComputedStyle(el).paddingTop)).toBe('24px')
    })

    test('margin paints a real outset', async ({ page }) => {
        const root = await open(page)

        await setProps(page, 'window', { margin: '12px' })

        await expect.poll(() => root.evaluate((el) => getComputedStyle(el).marginTop)).toBe('12px')
    })
})
