import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * #2058 — Échap rend le focus au champ ; la grille du calendrier suit le patron
 * WAI-ARIA APG « Date Picker Dialog ». Uniquement de vraies touches.
 */
const PICKERS = [
    ['OrigamDatePickerField', '.origam-date-picker-field', '.origam-date-picker-field__content'],
    ['OrigamColorPickerField', '.origam-color-picker-field', '.origam-color-picker-field__content']
] as const

test.describe('#2058 — Échap depuis le popup', () => {
    for (const [component, root, content] of PICKERS) {
        for (const opener of ['clic', 'ArrowDown']) {
            test(`${component} ouvert au ${opener} : le focus revient sur le champ`, async ({ page }) => {
                await openBench(page, instance(component, { label: 'Field' }))
                const input = page.locator(`${root} input`).first()
                if (opener === 'clic') {
                    await input.click()
                } else {
                    await input.focus()
                    await page.keyboard.press('ArrowDown')
                }
                await expect(page.locator(content)).toBeVisible()
                for (let i = 0; i < 12; i++) {
                    if (await page.evaluate(s => !!document.activeElement?.closest(s), content)) break
                    await page.keyboard.press('Tab')
                }
                expect(await page.evaluate(s => !!document.activeElement?.closest(s), content)).toBe(true)
                await page.keyboard.press('Escape')
                await expect(page.locator(content)).toBeHidden()
                await expect(input).toBeFocused()
            })
        }
    }
})

test.describe('#2058 — grille du calendrier', () => {
    const open = async (page: Page, props: Record<string, unknown> = {}) => {
        await openBench(page, instance('OrigamDatePicker', { modelValue: ['2026-03-18'], firstDayOfWeek: 1, ...props }))
        await page.locator('[data-date="2026-03-18"] button').focus()
    }
    const day = (page: Page, iso: string) => page.locator(`[role="grid"] [data-date="${iso}"] button`).last()
    const press = async (page: Page, key: string, expected: string) => {
        await page.keyboard.press(key)
        await expect(day(page, expected)).toBeFocused()
    }

    test('role="grid", lignes, un seul jour tabulable, axe propre', async ({ page }) => {
        await open(page)
        const grid = page.getByRole('grid')
        await expect(grid).toHaveAttribute('aria-label', /2026/)
        await expect(grid.getByRole('columnheader')).toHaveCount(7)
        await expect(grid.getByRole('row')).toHaveCount(7)
        await expect(grid.locator('[aria-selected="true"]')).toHaveAttribute('data-date', '2026-03-18')
        await expect(grid.locator('button[tabindex="0"]')).toHaveCount(1)
        const results = await new AxeBuilder({ page }).include('[role="grid"]').disableRules(['color-contrast']).analyze()
        expect(results.violations.map(v => v.id)).toEqual([])
        await page.keyboard.press('Shift+Tab')
        await page.keyboard.press('Tab')
        await expect(day(page, '2026-03-18')).toBeFocused()
        await page.keyboard.press('Tab')
        expect(await page.evaluate(() => !!document.activeElement?.closest('[role="grid"]'))).toBe(false)
    })

    test('flèches, Début, Fin, PagePréc, PageSuiv, changement de mois', async ({ page }) => {
        await open(page)
        await press(page, 'ArrowRight', '2026-03-19')
        await press(page, 'ArrowLeft', '2026-03-18')
        await press(page, 'ArrowDown', '2026-03-25')
        await press(page, 'ArrowUp', '2026-03-18')
        await press(page, 'Home', '2026-03-16')
        await press(page, 'End', '2026-03-22')
        await press(page, 'PageDown', '2026-04-22')
        await press(page, 'PageUp', '2026-03-22')
        await press(page, 'ArrowDown', '2026-03-29')
        await press(page, 'ArrowDown', '2026-04-05')
        await press(page, 'Shift+PageDown', '2027-04-05')
        await expect(page.getByRole('grid').last()).toHaveAttribute('aria-label', /2027/)
    })

    test('les jours désactivés sont sautés et les bornes tiennent ; Entrée sélectionne', async ({ page }) => {
        await open(page, { min: '2026-03-10', max: '2026-03-20' })
        await press(page, 'ArrowDown', '2026-03-18')
        await press(page, 'ArrowRight', '2026-03-19')
        await press(page, 'ArrowRight', '2026-03-20')
        await press(page, 'ArrowRight', '2026-03-20')
        await press(page, 'ArrowLeft', '2026-03-19')
        await page.keyboard.press('Enter')
        await expect(page.locator('[role="gridcell"][aria-selected="true"]')).toHaveAttribute('data-date', '2026-03-19')
    })
})
