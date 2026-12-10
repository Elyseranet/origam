import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * #1126 — box size, label weight and disabled look of the selection control are configurable.
 * Each case measures the DEFAULT first (must not move), then the configured value.
 */
const CB = (props: Record<string, unknown> = {}) => instance('OrigamCheckbox', { label: 'Consent', ...props })

const measure = (page: import('@playwright/test').Page) => page.evaluate(() => {
    const box = document.querySelector('.origam-selection-control__input') as HTMLElement
    const wrapper = document.querySelector('.origam-selection-control__wrapper') as HTMLElement
    const label = document.querySelector('.origam-label') as HTMLElement
    const row = document.querySelector('.origam-selection-control') as HTMLElement
    const r = box.getBoundingClientRect()
    return {
        box: `${r.width}x${r.height}`,
        wrapper: `${wrapper.getBoundingClientRect().width}x${wrapper.getBoundingClientRect().height}`,
        weight: getComputedStyle(label).fontWeight,
        rowOpacity: getComputedStyle(row).opacity,
        boxOpacity: getComputedStyle(box).opacity,
        labelOpacity: getComputedStyle(label).opacity
    }
})

test.describe('OrigamCheckbox — configurable (#1126)', () => {
    test('box size follows the wrapper tokens; default unchanged', async ({ page }) => {
        await openBench(page, CB())
        expect((await measure(page)).box).toBe('40x40')

        await openBench(page, CB())
        await page.addStyleTag({ content: '.origam-checkbox{--origam-selection-control__wrapper---width:20px;--origam-selection-control__wrapper---height:20px}' })
        const m = await measure(page)
        expect(m.box).toBe('20x20')
        expect(m.wrapper).toBe('20x20')
    })

    test('density still adds its offset on top of the token', async ({ page }) => {
        await openBench(page, CB({ density: 'compact' }))
        expect((await measure(page)).box).toBe('28x28')
    })

    test('fontWeight reaches the label; default stays regular', async ({ page }) => {
        await openBench(page, CB())
        expect((await measure(page)).weight).toBe('400')

        await openBench(page, CB({ fontWeight: 'semibold' }))
        expect((await measure(page)).weight).toBe('600')
    })

    test('disabled: default dims the row; tokens dim only the control and keep the label readable', async ({ page }) => {
        await openBench(page, CB({ disabled: true }))
        const before = await measure(page)
        expect(before.rowOpacity).toBe('0.5')
        expect(before.boxOpacity).toBe('1')

        await openBench(page, CB({ disabled: true }))
        await page.addStyleTag({ content: '.origam-checkbox{--origam-selection-control---opacity-disabled:1;--origam-selection-control__input---opacity-disabled:0.5}' })
        const after = await measure(page)
        expect(after.rowOpacity).toBe('1')
        expect(after.boxOpacity).toBe('0.5')
        expect(after.labelOpacity).toBe('1')
    })
})
