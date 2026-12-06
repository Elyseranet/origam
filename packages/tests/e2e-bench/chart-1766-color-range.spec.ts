import { expect, test } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * #1766 — `OrigamChart type="heatmap"` must forward `colorRange` to the heatmap
 * (it was dropped: the prop had no effect), and a `color-mix()` / `oklch()`
 * colour must pass through unchanged instead of falling back to `currentColor`.
 */
const CELLS = '[data-cy^="origam-chart-heatmap-cell-"]:not([data-cy*="-group-"])'

const DATA = ['Mon', 'Tue'].flatMap(y => ['a', 'b', 'c'].map((x, i) => ({ x, y, value: i + 1 })))
const BASE = instance('OrigamChart', {
    type: 'heatmap', series: [{ name: 'S', data: DATA }], animated: false, height: 300
}, { id: 'chart' })

test.describe('OrigamChart heatmap — colorRange (#1766)', () => {
    test('colorRange set on OrigamChart reaches the heatmap cells', async ({ page }) => {
        const sandbox = await openBench(page, BASE)
        const cells = sandbox.locator(CELLS)
        await expect(cells).toHaveCount(6)
        await expect(cells.last()).not.toHaveAttribute('style', /warning/)

        await setProps(page, 'chart', { colorRange: ['primary', 'warning'] })
        await expect(cells.last()).toHaveAttribute('style', /warning/)
    })

    test('a color-mix() colour in colorRange is kept, not replaced by currentColor', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChart', {
            ...BASE.props, colorRange: ['color-mix(in oklch, red 50%, white)', 'oklch(0.5 0.2 250)']
        }, { id: 'chart' }))
        const cells = sandbox.locator(CELLS)
        await expect(cells).toHaveCount(6)
        const style = await cells.last().getAttribute('style')
        expect(style).toContain('oklch(0.5 0.2 250)')
        expect(style).toContain('color-mix(in oklch, red')
        expect(style?.toLowerCase()).not.toContain('currentcolor')
    })
})
