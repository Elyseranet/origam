import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * #2059 — drawer sous reduced-motion, popup des exigences du mot de passe,
 * nom de la listbox du select.
 */
test.describe('#2059', () => {
    for (const [motion, duration] of [['reduce', '1e-05s'], ['no-preference', '0.25s']] as const) {
        test(`OrigamDrawer : translation de ${duration} avec ${motion}`, async ({ page }) => {
            await page.emulateMedia({ reducedMotion: motion })
            await openBench(page, instance('OrigamDrawer', { modelValue: true }))
            const measured = await page.locator('.origam-drawer').first().evaluate((el) => {
                el.classList.add('origam-transition--drawer-enter-active')
                return getComputedStyle(el).transitionDuration
            })
            expect(measured).toBe(duration)
        })
    }

    test('OrigamPasswordField : exigences décrites par le champ, pas un menu, fermées par Échap', async ({ page }) => {
        await openBench(page, instance('OrigamPasswordField', { label: 'Password', requirements: true, needNumber: true }))
        const input = page.locator('input[type="password"]')
        await input.focus()
        const popup = page.locator('.origam-password-field__info')
        await expect(popup).toBeVisible()
        await expect(page.getByRole('menu')).toHaveCount(0)
        await expect(page.getByRole('group', { name: 'Password requirements' })).toBeVisible()
        await expect(input).toHaveAccessibleDescription(/8 characters: not met.*a number: not met/)
        await page.keyboard.type('abcdefg1')
        await expect(input).toHaveAccessibleDescription(/8 characters: met.*a number: met/)
        const results = await new AxeBuilder({ page }).withRules(['aria-allowed-attr', 'aria-allowed-role', 'aria-valid-attr-value']).analyze()
        expect(results.violations.map(v => v.id)).toEqual([])

        await page.keyboard.press('Escape')
        await expect(popup).toBeHidden()
        await expect(input).toBeFocused()
        await expect(input).not.toHaveAccessibleDescription(/characters/)

        await page.keyboard.press('Tab')
        await page.keyboard.press('Shift+Tab')
        await expect(popup).toBeVisible()
    })

    test('OrigamSelect : la listbox porte le nom du champ', async ({ page }) => {
        await openBench(page, instance('OrigamSelect', { label: 'Country', items: ['France', 'Spain'] }))
        await page.locator('input[role="combobox"]').focus()
        await page.keyboard.press('ArrowDown')
        await expect(page.getByRole('listbox', { name: 'Country' })).toBeVisible()
    })
})
