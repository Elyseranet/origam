import { expect, test, type Page } from '@playwright/test'
import { readSettledStyle } from './_support/settled-style'
import { openBench } from './_support/bench'
import { n } from './_support/data-layout-scene'

/**
 * Regression — `OrigamChip` default rendering must match the design
 * baseline (mirrors Vuetify's `v-chip`). Pre-fix the chip rendered
 * 18 px tall with 0 padding because:
 *   • `withDefaults` had no `size: SIZES.DEFAULT`, so `useSize` emitted
 *     no `--size-*` class at all.
 *   • The size variant rules only set `padding` + `font-size` (via a
 *     dead-end CSS-var indirection); they never declared `height` or
 *     `line-height`.
 *
 * The `withDefaults` fallback is still `size: SIZES.DEFAULT` (32px), but
 * that value is only ever seen by a consumer who opts out of the shipped
 * baseline theme. ⛔ Since #360 (v3.0.0 harvest), `createOrigam()` no longer
 * installs it unconditionally — a consumer opts in via
 * `createOrigam({ themes: origamTheme })`. This bench
 * (the frame of `histoire.setup.ts`) does exactly that, which is why it still always
 * layers the root-scoped `origam` identity theme (ADR-004/005,
 * `packages/ds/src/themes/origam.theme.ts`) on top, which sets
 * `'origam-chip': { size: 'small', variant: 'outlined', color: 'primary',
 * pill: true, border: true, borderColor: '...' }`. That theme block is
 * resolved onto every instance's props by the global props resolver
 * (`installThemePropsResolver`), so it wins over `withDefaults` for any
 * app built with `createOrigam()` — the actual, current default chip is
 * 26 px tall (24px box + 1px border each side), 10 px horizontal padding,
 * 12 px font, pill + outlined + primary. See CLAUDE.md ADR-005 section
 * ("How theme.components props actually resolve").
 */

// #1727 L5 — Histoire Variant « Default » (init { text: 'Chip', bgColor: 'primary' }) is this scene.
const DEFAULT = n('OrigamChip', { text: 'Chip', bgColor: 'primary' })

const sandboxOf = (page: Page) => page

const openVariant = async (page: Page, _variant: string) => {
    await openBench(page, DEFAULT)
}

test('OrigamChip default (origam baseline theme): 26px height, 10px padding, 12px font, --size-small class', async ({ page }) => {
    await openVariant(page, 'Default')
    const sandbox = sandboxOf(page)
    const chip = sandbox.locator('.origam-chip').first()
    await expect(chip).toBeVisible({ timeout: 8000 })

    const m = await chip.evaluate(el => {
        const cs = getComputedStyle(el)
        const box = el.getBoundingClientRect()
        return {
            height: box.height,
            paddingLeft: parseFloat(cs.paddingLeft),
            paddingRight: parseFloat(cs.paddingRight),
            fontSize: parseFloat(cs.fontSize),
            classes: el.className
        }
    })

    expect(m.classes).toContain('origam-chip--size-small')
    expect(m.classes).toContain('origam-chip--pill')
    expect(m.classes).toContain('origam-chip--border')
    expect(m.height).toBe(26)
    expect(m.paddingLeft).toBe(10)
    expect(m.paddingRight).toBe(10)
    expect(m.fontSize).toBe(12)
})

test('OrigamChip size scale: x-small < small < default < large < x-large in height', async ({ page }) => {
    await openVariant(page, 'Default')
    const sandbox = sandboxOf(page)
    const chip = sandbox.locator('.origam-chip').first()
    await expect(chip).toBeVisible({ timeout: 8000 })

    const heights: Record<string, number> = {}
    for (const size of ['x-small', 'small', 'default', 'large', 'x-large']) {
        await chip.evaluate((el, s) => {
            el.classList.remove(
                'origam-chip--size-x-small',
                'origam-chip--size-small',
                'origam-chip--size-default',
                'origam-chip--size-large',
                'origam-chip--size-x-large'
            )
            el.classList.add(`origam-chip--size-${s}`)
        }, size)
        heights[size] = await readSettledStyle(async () => (await chip.boundingBox())!.height)
    }

    expect(heights['x-small']).toBeLessThan(heights['small'])
    expect(heights['small']).toBeLessThan(heights['default'])
    expect(heights['default']).toBeLessThan(heights['large'])
    expect(heights['large']).toBeLessThan(heights['x-large'])
})
