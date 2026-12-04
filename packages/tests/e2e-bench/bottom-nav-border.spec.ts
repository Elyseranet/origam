import { expect, test, type Page } from '@playwright/test'
import { hst, openFixture } from './_support/fixture'

const VARIANTS: Record<string, string> = {
    'Default': 'BottomNavDefault',
    'Design': 'BottomNavDesign',
}

const openVariant = (page: Page, variant: string) => openFixture(page, VARIANTS[variant])

const sandboxOf = (page: Page) => page




test('Default variant: BottomNav has NO visible border by default', async ({ page }) => {
    // The "Default" variant initialises border: false explicitly — border-widths
    // must resolve to 0 via CSS variable fallback.
    await openVariant(page, 'Default')
    const sandbox = sandboxOf(page)
    const nav = sandbox.locator('.origam-bottom-nav').first()
    await expect(nav).toBeVisible({ timeout: 8000 })

    const widths = await nav.evaluate(el => {
        const cs = getComputedStyle(el)
        return {
            top:    parseFloat(cs.borderTopWidth),
            right:  parseFloat(cs.borderRightWidth),
            bottom: parseFloat(cs.borderBottomWidth),
            left:   parseFloat(cs.borderLeftWidth)
        }
    })
    console.log('[bottom-nav default border widths]:', widths)
    expect(widths.top).toBe(0)
    expect(widths.right).toBe(0)
    expect(widths.bottom).toBe(0)
    expect(widths.left).toBe(0)
})

test('Border variant: enabling `border` prop produces a visible 1px border', async ({ page }) => {
    // Dedicated fixture folded into "Design" — flip the Border select from
    // its 'No Border' default to the legacy boolean-true option, which
    // resolves to the `thin` (~1px) utility width (see border.const.ts).
    await openVariant(page, 'Design')
    await hst(page, 'border', true)
    await page.waitForTimeout(400)
    const sandbox = sandboxOf(page)
    const nav = sandbox.locator('.origam-bottom-nav').first()
    await expect(nav).toBeVisible({ timeout: 8000 })

    const widths = await nav.evaluate(el => {
        const cs = getComputedStyle(el)
        return {
            top:    parseFloat(cs.borderTopWidth),
            right:  parseFloat(cs.borderRightWidth),
            bottom: parseFloat(cs.borderBottomWidth),
            left:   parseFloat(cs.borderLeftWidth)
        }
    })
    console.log('[bottom-nav border-on widths]:', widths)
    // `thin` resolves to ~1px in modern browsers.
    expect(widths.top).toBeGreaterThanOrEqual(1)
})
