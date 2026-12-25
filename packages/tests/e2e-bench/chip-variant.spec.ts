import { expect, test, type Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/*********************************************************
 * #1116 — `OrigamChip` `variant`, a props preset. The claim "nothing moves
 * without `variant`" is carried here by the absence of any preset property;
 * the unit spec pins the emitted rule.
 ********************************************************/

const open = (page: Page) => openBench(page, instance('test:ChipVariantScenes', {}, { id: 'chip' }))

const read = (page: Page, cy: string) => page.locator(`[data-cy="${cy}"]`).evaluate((el) => {
    const cs = getComputedStyle(el)

    return {
        background: cs.backgroundColor,
        color: cs.color,
        borderColor: cs.borderTopColor,
        borderWidth: cs.borderTopWidth,
        fontFamily: cs.fontFamily,
        fontSize: parseFloat(cs.fontSize),
        letterSpacing: cs.letterSpacing,
        textTransform: cs.textTransform,
        preset: cs.getPropertyValue('--origam-chip---preset-background-color')
    }
})

const TRANSPARENT = 'rgba(0, 0, 0, 0)'

test.describe('OrigamChip variant (#1116)', () => {
    test.beforeEach(async ({ page }) => { await open(page) })

    test('each preset paints', async ({ page }) => {
        const bare = await read(page, 'bare')
        const flat = await read(page, 'flat')
        const tonal = await read(page, 'tonal')
        const outlined = await read(page, 'outlined')
        const text = await read(page, 'text')
        const status = await read(page, 'status')

        expect(bare.preset).toBe('')
        expect(bare.borderColor).not.toBe(TRANSPARENT)

        expect(flat.borderColor).toBe(TRANSPARENT)
        expect(flat.background).toBe(bare.background)
        expect(tonal.background).not.toBe(bare.background)
        expect(outlined.background).toBe(TRANSPARENT)
        expect(outlined.borderColor).toBe(outlined.color)
        expect(outlined.borderWidth).toBe('1px')
        expect(text.background).toBe(TRANSPARENT)
        expect(text.borderColor).toBe(TRANSPARENT)

        expect(status.fontFamily).toMatch(/mono/i)
        expect(status.textTransform).toBe('uppercase')
        expect(parseFloat(status.letterSpacing)).toBeGreaterThan(0.5)
        expect(status.fontSize).toBeLessThan(bare.fontSize)
    })

    test('an explicit prop beats the preset', async ({ page }) => {
        await expect(page.locator('[data-cy="override"]')).toHaveClass(/origam-chip--variant-status/)

        const override = await read(page, 'override')

        expect(override.fontFamily).toMatch(/mono/i)

        expect(override.textTransform).toBe('lowercase')
        expect(override.background).toBe('rgb(255, 0, 0)')
    })

    test('the variant class carries no style', async ({ page }) => {
        const styled = await page.evaluate(() => [...document.styleSheets].flatMap((sheet) => [...sheet.cssRules])
            .filter((rule) => rule.cssText.includes('origam-chip--variant-')).length)

        expect(styled).toBe(0)
        await expect(page.locator('[data-cy="status"]')).toHaveClass(/origam-chip--variant-status/)

        const before = await read(page, 'status')
        await page.locator('[data-cy="status"]').evaluate((el) => el.classList.remove('origam-chip--variant-status'))

        expect(await read(page, 'status')).toEqual(before)
    })

    test('a selected chip of a group keeps the selected surface over the preset', async ({ page }) => {
        const selected = await read(page, 'selected')
        const tonal = await read(page, 'tonal')

        await expect(page.locator('[data-cy="selected"]')).toHaveClass(/origam-chip--selected/)
        expect(tonal.preset).not.toBe('')
        expect(selected.preset).not.toBe('')
        expect(selected.background).not.toBe(tonal.background)
    })
})
