import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * Migrated from `e2e/field-height.spec.ts` (#1727). Scene = Histoire Variant 0
 * (Design) of `OrigamTextField.story.vue`: `{ label: 'Label', color: 'primary' }`.
 *
 * Pre-fix `.origam-field__input` defaulted to `box-sizing: content-box`
 * so the inline padding stacked ON TOP of the min-height target.
 * Switching to `border-box` keeps the rendered height aligned with the
 * design-token-driven scale (P1·B: default is 36 px).
 */
test('OrigamTextField — field renders at 36px default (P1·B size scale)', async ({ page }) => {
    const sandbox = await openBench(page, instance('OrigamTextField', { label: 'Label', color: 'primary' }))
    const field = sandbox.locator('.origam-field').first()
    await expect(field).toBeVisible({ timeout: 8000 })
    const h = await field.evaluate(el => Math.round(el.getBoundingClientRect().height))
    expect(h).toBe(36)

    const inputBoxSizing = await sandbox.locator('.origam-field__input').first().evaluate(el => getComputedStyle(el).boxSizing)
    expect(inputBoxSizing).toBe('border-box')
})
