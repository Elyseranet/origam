import { expect, test } from '@playwright/test'
import { openBench } from './_support/bench'
import { TOGGLE_STATE } from './_support/btn-scenes'

/**
 * Regression spec — the active button inside an `OrigamBtnToggle` must
 * be visually distinct from its non-selected siblings. Pre-fix the
 * `--active` overlay opacity reused `--overlay-opacity-hover` (0.12),
 * which made the selected option indistinguishable from a hovered
 * non-selected one — the user couldn't see which option was current.
 *
 * The fix introduced a dedicated `--overlay-opacity-active` token
 * (default 0.2) so selected gets a stronger overlay than hover. We
 * assert the runtime opacity differs between an active sibling and a
 * non-active sibling.
 *
 * Migre vers le banc du playground (#1727, lot L2) : scene = Variant « State » de la
 * story OrigamBtnToggle (`bgColor: 'primary', modelValue: 1`).
 */

test('active button overlay opacity > non-active sibling opacity', async ({ page }) => {
    // Dedicated fixture folded into "State" — its default init-state
    // already sets modelValue: 1 (value=1 button, "One", selected) — see
    // OrigamBtnToggle.story.vue — so no control interaction is needed.
    const sandbox = await openBench(page, TOGGLE_STATE)
    await expect(sandbox.locator('.origam-btn-toggle').first()).toBeVisible({ timeout: 8000 })

    // Story default: `center` is selected (defaultValue = ref('center')).
    const activeOverlayOpacity = await sandbox
        .locator('.origam-btn--active .origam-btn__overlay')
        .first()
        .evaluate(el => parseFloat(getComputedStyle(el).opacity))

    const inactiveOverlayOpacity = await sandbox
        .locator('.origam-btn:not(.origam-btn--active) .origam-btn__overlay')
        .first()
        .evaluate(el => parseFloat(getComputedStyle(el).opacity))

    console.log('[active overlay opacity]:', activeOverlayOpacity)
    console.log('[inactive overlay opacity]:', inactiveOverlayOpacity)

    // The active overlay must be visible (≥ 0.15 to clear the noise floor).
    expect(activeOverlayOpacity).toBeGreaterThanOrEqual(0.15)
    // Inactive btn overlay is invisible at rest.
    expect(inactiveOverlayOpacity).toBeLessThan(0.05)
    // Active is strictly stronger than inactive.
    expect(activeOverlayOpacity).toBeGreaterThan(inactiveOverlayOpacity)
})

test('active button overlay > hover overlay (selected reads as "more present")', async ({ page }) => {
    // Dedicated fixture folded into "State" — its default init-state
    // already sets modelValue: 1 (value=1 button, "One", selected) — see
    // OrigamBtnToggle.story.vue — so no control interaction is needed.
    const sandbox = await openBench(page, TOGGLE_STATE)
    await expect(sandbox.locator('.origam-btn-toggle').first()).toBeVisible({ timeout: 8000 })

    const activeOverlayOpacity = await sandbox
        .locator('.origam-btn--active .origam-btn__overlay')
        .first()
        .evaluate(el => parseFloat(getComputedStyle(el).opacity))

    // Hover the FIRST non-active sibling, sample its overlay.
    const inactiveBtn = sandbox.locator('.origam-btn:not(.origam-btn--active)').first()
    await inactiveBtn.hover()
    await page.waitForTimeout(250)
    const hoverOverlayOpacity = await inactiveBtn
        .locator('.origam-btn__overlay')
        .evaluate(el => parseFloat(getComputedStyle(el).opacity))

    console.log('[active overlay]:', activeOverlayOpacity, ' [hover overlay]:', hoverOverlayOpacity)

    // Pre-fix both equalled 0.12 → indistinguishable. Post-fix active = 0.2,
    // hover = 0.12, so active reads as the dominant state.
    expect(activeOverlayOpacity).toBeGreaterThan(hoverOverlayOpacity)
})
