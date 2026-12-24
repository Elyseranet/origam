import { expect, test } from '@playwright/test'
import { openFixture } from './_support/fixture'

/** #2059 (CommandPalette) — WCAG 4.1.3: the result count and the empty state are announced. */
test.describe('OrigamCommandPalette — annonce des resultats (#2059)', () => {
    test('nombre de resultats puis aucun resultat dans une region status persistante', async ({ page }) => {
        await openFixture(page, 'CommandPaletteDefault')
        await page.getByRole('button', { name: 'Open palette', exact: true }).click()
        const status = page.getByRole('dialog').getByRole('status')
        await expect(status).toHaveText('6 results')
        const node = await status.elementHandle()
        await page.keyboard.type('toggle')
        await expect(status).toHaveText('1 result')
        await page.keyboard.type('zzzz')
        await expect(status).toHaveText('No results')
        expect(await node!.evaluate(el => el.isConnected)).toBe(true)
    })
})
