import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * #2056 — patron WAI-ARIA APG « Menu Button », sous-menus compris. Uniquement de
 * vraies touches.
 */
const open = async (page: Page) => {
    await openBench(page, instance('test:MenuKeyboard'), true)
    await page.locator('[data-cy="before"]').focus()
    await page.keyboard.press('Tab')
    await expect(trigger(page)).toBeFocused()
}
const trigger = (page: Page) => page.locator('[data-cy="trigger"]')
const item = (page: Page, name: string) => page.getByRole('menuitem', { name, exact: true })
const selected = (page: Page) => page.locator('[data-cy="selected"]')

test.describe('OrigamMenu — clavier #2056', () => {
    for (const [key, first] of [['Enter', 'New'], ['Space', 'New'], ['ArrowDown', 'New'], ['ArrowUp', 'Print']]) {
        test(`${key} ouvre et place le focus sur « ${first} »`, async ({ page }) => {
            await open(page)
            await page.keyboard.press(key)
            await expect(item(page, first)).toBeFocused()
            await page.keyboard.press('Escape')
            await expect(trigger(page)).toBeFocused()
            // réouverture : le contenu est déjà monté
            await page.keyboard.press(key)
            await expect(item(page, first)).toBeFocused()
        })
    }

    test('flèches, Début, Fin et première lettre', async ({ page }) => {
        await open(page)
        await page.keyboard.press('Enter')
        await expect(item(page, 'New')).toBeFocused()
        await page.keyboard.press('ArrowDown')
        await expect(item(page, 'Open recent')).toBeFocused()
        await page.keyboard.press('ArrowUp')
        await page.keyboard.press('ArrowUp')
        await expect(item(page, 'Print')).toBeFocused()
        await page.keyboard.press('Home')
        await expect(item(page, 'New')).toBeFocused()
        await page.keyboard.press('End')
        await expect(item(page, 'Print')).toBeFocused()
        await page.keyboard.press('s')
        await expect(item(page, 'Save')).toBeFocused()
        await page.keyboard.press('o')
        await expect(item(page, 'Open recent')).toBeFocused()
    })

    for (const key of ['Enter', 'Space']) {
        test(`${key} sur un item sélectionne, ferme et rend le focus au déclencheur`, async ({ page }) => {
            await open(page)
            await page.keyboard.press('Enter')
            await expect(item(page, 'New')).toBeFocused()
            await page.keyboard.press(key)
            await expect(item(page, 'New')).toBeHidden()
            await expect(trigger(page)).toBeFocused()
            await expect(selected(page)).toHaveText('New;')
        })
    }

    test('Droite entre dans le sous-menu, Gauche en sort', async ({ page }) => {
        await open(page)
        await page.keyboard.press('Enter')
        await expect(item(page, 'New')).toBeFocused()
        await page.keyboard.press('ArrowDown')
        await page.keyboard.press('ArrowRight')
        await expect(item(page, 'Alpha')).toBeFocused()
        await page.keyboard.press('ArrowDown')
        await expect(item(page, 'Beta')).toBeFocused()
        await page.keyboard.press('ArrowLeft')
        await expect(item(page, 'Alpha')).toBeHidden()
        await expect(item(page, 'Open recent')).toBeFocused()
    })

    for (const key of ['Enter', 'Space']) {
        test(`${key} ouvre le sous-menu et y entre ; choisir ferme tout`, async ({ page }) => {
            await open(page)
            await page.keyboard.press('Enter')
            await expect(item(page, 'New')).toBeFocused()
            await page.keyboard.press('ArrowDown')
            await page.keyboard.press(key)
            await expect(item(page, 'Alpha')).toBeFocused()
            await page.keyboard.press('Enter')
            await expect(item(page, 'New')).toBeHidden()
            await expect(trigger(page)).toBeFocused()
            await expect(selected(page)).toHaveText('Alpha;')
        })
    }

    test('Tab ferme le menu et passe à l\'élément suivant', async ({ page }) => {
        await open(page)
        await page.keyboard.press('Enter')
        await expect(item(page, 'New')).toBeFocused()
        await page.keyboard.press('Tab')
        await expect(item(page, 'New')).toBeHidden()
        await expect(page.locator('[data-cy="zone"]')).toBeFocused()
    })

    test('rôles menuitem, nom tiré du déclencheur, axe propre ; la liste hors menu ne change pas', async ({ page }) => {
        await open(page)
        await page.keyboard.press('Enter')
        await expect(page.getByRole('menu', { name: 'File' })).toBeVisible()
        await expect(page.getByRole('menuitem')).toHaveCount(4)
        // Pendant le fondu d'ouverture, axe lit une encre à moitié opaque (#78717b, 4.33:1).
        await page.waitForFunction(() => document.getAnimations().length === 0)
        const results = await new AxeBuilder({ page }).include('[role="menu"]').analyze()
        expect(results.violations.map(v => v.id)).toEqual([])
        await expect(page.locator('[data-cy="plain"]')).toHaveAttribute('role', 'list')
        await expect(page.locator('[data-cy="plain"] [role="listitem"]')).toHaveCount(1)
    })

    test('menu contextuel : nommé, focus sur le premier item, Échap après une flèche rend le focus', async ({ page }) => {
        await open(page)
        await page.keyboard.press('Tab')
        const zone = page.locator('[data-cy="zone"]')
        await expect(zone).toBeFocused()
        await zone.click({ button: 'right' })
        await expect(page.getByRole('menu', { name: 'Menu' })).toBeVisible()
        await expect(item(page, 'New')).toBeFocused()
        await page.keyboard.press('ArrowDown')
        await expect(item(page, 'Open recent')).toBeFocused()
        await page.keyboard.press('Escape')
        await expect(item(page, 'New')).toBeHidden()
        await expect(zone).toBeFocused()
    })
})
