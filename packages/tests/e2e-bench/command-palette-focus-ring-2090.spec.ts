import { expect, test, type Page } from '@playwright/test'
import { measure, setMode, type TMode } from './_support/contrast'
import { openFixture } from './_support/fixture'

/** #2090 — the search field of the palette showed its focus by the caret alone. */
const ring = (page: Page) => measure<{ style: string, width: number, ratio: number, radius: string }>(page, `(P) => {
    const cs = getComputedStyle(document.querySelector('.origam-command-palette__search'))
    const surface = P.rgba(getComputedStyle(document.querySelector('.origam-command-palette__dialog')).backgroundColor).slice(0, 3)
    return { style: cs.outlineStyle, width: parseFloat(cs.outlineWidth), ratio: P.cr(P.rgba(cs.outlineColor).slice(0, 3), surface), radius: cs.borderTopLeftRadius }
}`)

const open = async (page: Page, mode: TMode) => {
    await openFixture(page, 'CommandPaletteDefault')
    await setMode(page, mode)
    await page.getByRole('button', { name: 'Open palette', exact: true }).focus()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('combobox')).toBeFocused()
}

for (const [mode, forcedColors] of [['light', 'none'], ['dark', 'none'], ['light', 'active']] as const) {
    test(`#2090 — the focused search field wears a ring (${mode}, forced-colors ${forcedColors})`, async ({ page }) => {
        await page.emulateMedia({ forcedColors })
        await open(page, mode)
        const focused = await ring(page)
        expect(focused.style).toBe('solid')
        expect(focused.width).toBe(2)
        expect(focused.ratio).toBeGreaterThanOrEqual(3)

        await page.getByRole('combobox').evaluate((el: HTMLElement) => el.blur())
        expect(await ring(page)).toMatchObject({ style: 'none', radius: '0px' })
    })
}
