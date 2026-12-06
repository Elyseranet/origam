import { expect, test } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * Regression spec for issue #431 — pure-red error state / off-token
 * palette in Switch and SliderField(Track).
 *
 * Cannot be proven in jsdom (no real CSS cascade, no var() resolution) —
 * hence Playwright against a running Histoire instance. Rather than
 * asserting a specific hex (the active Histoire theme in this repo
 * overrides some semantic tokens for demo purposes, so the resolved
 * value is environment-dependent), each assertion proves the STRUCTURAL
 * claim the issue makes: the rendered color now comes from a live
 * `--origam-…` custom property (theme-reactive), not a hardcoded
 * literal baked into the stylesheet. Concretely: read the custom
 * property's own resolved value and assert the element's computed
 * color/background-color MATCHES it exactly — that can only hold if
 * the SCSS genuinely consumes `var(--origam-…)` rather than a literal.
 *
 * Histoire's `HstCheckbox` control renders as `role="checkbox"` with an
 * accessible name (its label text) — a stable, non-brittle Playwright
 * target (unlike the `HstSelect` picker dropdown, which the project's
 * own story-testing convention flags as custom DOM).
 */


const rgbToHexLike = (rgb: string): string => {
    const m = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/)
    if (!m) return rgb
    return `#${[m[1], m[2], m[3]].map((n) => Number(n).toString(16).padStart(2, '0')).join('')}`
}

test.describe('OrigamSwitch — error/readonly track & thumb no longer hardcoded (#431)', () => {
    // Variant 2 (Functional) of `OrigamSwitch.story.vue`
    const SWITCH_FUNCTIONAL = instance('OrigamSwitch', { modelValue: false, label: 'Switch' })

    test('error state: track background-color/color come from --origam-switch__track---*-error, not a literal', async ({ page }) => {
        const sandbox = await openBench(page, SWITCH_FUNCTIONAL)
        await expect(sandbox.locator('.origam-switch-track').first()).toBeVisible({ timeout: 12000 })

        await setProps(page, 'OrigamSwitch', { error: true })

        const track = sandbox.locator('.origam-switch-track').first()
        await expect(track).toHaveClass(/origam-switch-track--error/)
        // `.origam-switch-track` has a 0.2s `transition: background-color`;
        // reading computed style immediately after the class lands catches
        // the interpolated mid-transition color, not the settled one.
        await page.waitForTimeout(400)

        const result = await track.evaluate((el) => {
            const cs = getComputedStyle(el)
            return {
                bg: cs.backgroundColor,
                color: cs.color,
                varBg: cs.getPropertyValue('--origam-switch__track---background-color-error').trim(),
                varColor: cs.getPropertyValue('--origam-switch__track---color-error').trim()
            }
        })

        expect(result.varBg).not.toBe('')
        expect(result.varColor).not.toBe('')
        expect(rgbToHexLike(result.bg)).toBe(result.varBg.toLowerCase())
        expect(rgbToHexLike(result.color)).toBe(result.varColor.toLowerCase())
        // The old defect: hardcoded pure red/white, identical in every theme.
        expect(result.bg).not.toBe('rgb(255, 0, 0)')
    })

    test('error state: thumb background-color/color come from --origam-switch__thumb---*-error', async ({ page }) => {
        const sandbox = await openBench(page, SWITCH_FUNCTIONAL)
        await expect(sandbox.locator('.origam-switch-track').first()).toBeVisible({ timeout: 12000 })

        await setProps(page, 'OrigamSwitch', { error: true })
        await page.waitForTimeout(400)

        const thumb = sandbox.locator('.origam-switch__thumb').first()
        const result = await thumb.evaluate((el) => {
            const cs = getComputedStyle(el)
            return {
                bg: cs.backgroundColor,
                color: cs.color,
                varBg: cs.getPropertyValue('--origam-switch__thumb---background-color-error').trim(),
                varColor: cs.getPropertyValue('--origam-switch__thumb---color-error').trim()
            }
        })

        expect(result.varBg).not.toBe('')
        expect(rgbToHexLike(result.bg)).toBe(result.varBg.toLowerCase())
        expect(rgbToHexLike(result.color)).toBe(result.varColor.toLowerCase())
        expect(result.bg).not.toBe('rgb(255, 0, 0)')
    })

    test('readonly state: track gets pointer-events:none + cursor:default (was visually identical to a normal switch)', async ({ page }) => {
        const sandbox = await openBench(page, SWITCH_FUNCTIONAL)
        await expect(sandbox.locator('.origam-switch-track').first()).toBeVisible({ timeout: 12000 })

        await setProps(page, 'OrigamSwitch', { readonly: true })

        const track = sandbox.locator('.origam-switch-track').first()
        await expect(track).toHaveClass(/origam-switch-track--readonly/)

        const cs = await track.evaluate((el) => {
            const s = getComputedStyle(el)
            return { pointerEvents: s.pointerEvents, cursor: s.cursor }
        })
        expect(cs.pointerEvents).toBe('none')
        expect(cs.cursor).toBe('default')
    })
})

test.describe('OrigamSliderFieldTrack — default palette (background/fill/tick) no longer hardcoded (#431)', () => {
    // Variant 0 (Design) of `OrigamSliderFieldTrack.story.vue`
    const TRACK_DESIGN = instance('OrigamSliderFieldTrack', { start: 25, stop: 75, size: 4 })

    test('background/fill/tick/tick--filled colors match their live --origam-slider-field(-track)__… custom properties', async ({ page }) => {
        const sandbox = await openBench(page, TRACK_DESIGN)
        const track = sandbox.locator('.origam-slider-field-track').first()
        // Standalone (outside <OrigamSliderField>) the track has no intrinsic
        // height of its own — that's supplied by the parent's `:deep()` rule
        // — so it can render at zero size here. Presence, not visibility, is
        // what this test needs; computed style resolves regardless of size.
        await expect(track).toBeAttached({ timeout: 12000 })

        const bg = sandbox.locator('.origam-slider-field-track__background').first()
        const fill = sandbox.locator('.origam-slider-field-track__fill').first()

        const bgResult = await bg.evaluate((el) => {
            const cs = getComputedStyle(el)
            // #1758 — le jeton est desormais un `color-mix()` : sa valeur brute n'est pas une couleur
            // comparable. On le fait resoudre par le navigateur sur un element temoin.
            const probe = document.createElement('div')
            probe.style.backgroundColor = 'var(--origam-slider-field__track---background-color)'
            el.parentElement!.appendChild(probe)
            const resolved = getComputedStyle(probe).backgroundColor
            probe.remove()
            return { color: cs.backgroundColor, resolved, varValue: cs.getPropertyValue('--origam-slider-field__track---background-color').trim() }
        })
        expect(bgResult.varValue).not.toBe('')
        expect(bgResult.color).toBe(bgResult.resolved)
        // Old defect: hardcoded rgb(148, 148, 148) regardless of theme.
        expect(bgResult.color).not.toBe('rgb(148, 148, 148)')

        const fillResult = await fill.evaluate((el) => {
            const cs = getComputedStyle(el)
            return {
                color: cs.backgroundColor,
                // #C2 (2026-09-11) — renamed from the mangled
                // `--origam-slider-field---track-fill-background-color` (the
                // now-removed pipeline flattened the hyphenated BEM-child key)
                // to the correct `--origam-{component}__{child}---{property}` shape.
                varValue: cs.getPropertyValue('--origam-slider-field-track__fill---background-color').trim()
            }
        })
        expect(fillResult.varValue).not.toBe('')
        expect(rgbToHexLike(fillResult.color)).toBe(fillResult.varValue.toLowerCase())
        expect(fillResult.color).not.toBe('rgb(84, 84, 84)')
    })
})

test.describe('OrigamSliderField — error text color and thumb color no longer hardcoded (#431)', () => {
    // Variant 1 (Functional) of `OrigamSliderField.story.vue`
    const SLIDER_FIELD_FUNCTIONAL = instance('OrigamSliderField', { modelValue: 40, label: 'Slider', min: 0, max: 100, step: 1, color: 'primary' })

    test('error state: .origam-slider-field__container color matches --origam-slider-field---color-error', async ({ page }) => {
        const sandbox = await openBench(page, SLIDER_FIELD_FUNCTIONAL)
        await expect(sandbox.locator('.origam-slider-field').first()).toBeVisible({ timeout: 12000 })

        await setProps(page, 'OrigamSliderField', { error: true })

        const container = sandbox.locator('.origam-slider-field__container').first()
        const result = await container.evaluate((el) => {
            const cs = getComputedStyle(el)
            return { color: cs.color, varValue: cs.getPropertyValue('--origam-slider-field---color-error').trim() }
        })
        expect(result.varValue).not.toBe('')
        expect(rgbToHexLike(result.color)).toBe(result.varValue.toLowerCase())
        expect(result.color).not.toBe('rgb(255, 0, 0)')
    })

    test('thumb color matches --origam-slider-field__thumb---background-color (was a hardcoded literal)', async ({ page }) => {
        const sandbox = await openBench(page, SLIDER_FIELD_FUNCTIONAL)
        await expect(sandbox.locator('.origam-slider-field').first()).toBeVisible({ timeout: 12000 })

        const thumb = sandbox.locator('.origam-slider-field-thumb').first()
        const result = await thumb.evaluate((el) => {
            const cs = getComputedStyle(el)
            return { color: cs.color, varValue: cs.getPropertyValue('--origam-slider-field__thumb---background-color').trim() }
        })
        expect(result.varValue).not.toBe('')
        expect(rgbToHexLike(result.color)).toBe(result.varValue.toLowerCase())
        expect(result.color).not.toBe('rgb(66, 66, 66)')
    })
})
