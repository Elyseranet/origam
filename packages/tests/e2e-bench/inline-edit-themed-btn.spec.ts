import { expect, test } from '@playwright/test'

import { instance, openBench } from './_support/bench'

/**
 * #1523 — a `rounded` posed on `origam-btn` by a theme / `OrigamDefaultsProvider`
 * (same ADR-005 resolver, ranks 2-3) must not take over the InlineEdit's own
 * action buttons: their radius stays driven by `--origam-inline-edit__action-btn---border-radius`.
 */
test('InlineEdit action buttons keep their token radius under a themed origam-btn rounded', async ({ page }) => {
    const radii: Record<string, string> = {}
    for (const [label, defaults] of [['bare', {}], ['themed', { 'origam-btn': { rounded: 'full' } }]] as const) {
        await openBench(page, instance('OrigamDefaultsProvider', { defaults }, {
            children: { default: [instance('OrigamInlineEdit', { modelValue: 'x', showActions: true })] }
        }))
        radii[label] = await page.locator('.origam-inline-edit__action-btn--edit').evaluate(el => getComputedStyle(el).borderTopLeftRadius)
    }
    expect(radii.bare).not.toBe('0px')
    expect(radii.themed).toBe(radii.bare)
    expect(radii.themed).not.toBe('9999px')
})
