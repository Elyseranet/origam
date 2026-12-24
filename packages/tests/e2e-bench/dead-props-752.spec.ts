import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import { openFixture } from './_support/fixture'

/*********************************************************
 * #752 — `Menu.itemType`, the snackbar `action` slot, and the hover menu from the keyboard.
 ********************************************************/
const items = [
    { type: 'subheader', title: 'Edit' },
    { title: 'Cut' },
    { type: 'divider' },
    { title: 'Delete' }
]

test.describe('#752 OrigamMenu itemType', () => {
    test('renders dividers and subheaders that are not menu items', async ({ page }) => {
        await openBench(page, instance('OrigamMenu', { modelValue: true, items, closeOnContentClick: false } as never))
        const menu = page.locator('.origam-menu__content')
        await expect(menu.getByRole('menuitem')).toHaveText(['Cut', 'Delete'])
        await expect(menu.getByRole('separator')).toHaveCount(1)
        await expect(menu.locator('.origam-list-subheader')).toHaveText('Edit')
    })

    test('arrows and type-ahead skip them', async ({ page }) => {
        await openFixture(page, 'MenuItemType')
        await page.getByRole('button', { name: 'Actions' }).focus()
        await page.keyboard.press('ArrowDown')
        const cut = page.getByRole('menuitem', { name: 'Cut' })
        const remove = page.getByRole('menuitem', { name: 'Delete' })
        await expect(cut).toBeFocused()
        await page.keyboard.press('ArrowDown')
        await expect(remove).toBeFocused()
        await page.keyboard.press('ArrowDown')
        await expect(cut).toBeFocused()
        await page.keyboard.press('e')
        await expect(cut).toBeFocused()
    })

    test('a submenu receives no row-only key as an attribute', async ({ page }) => {
        const nested = [{ title: 'Share', subtitle: 'Sub', href: '#x', children: [{ title: 'Mail' }] }]
        await openBench(page, instance('OrigamMenu', { modelValue: true, items: nested, closeOnContentClick: false } as never))
        await page.getByRole('menuitem', { name: 'Share' }).click()
        await expect(page.getByRole('menuitem', { name: 'Mail' })).toBeVisible()
        await expect(page.locator('div[subtitle], div[href]')).toHaveCount(0)
    })
})

test.describe('#752 OrigamMenu openOnHover', () => {
    test('opens from the keyboard without opening on focus', async ({ page }) => {
        await openFixture(page, 'MenuItemType')
        await page.getByRole('button', { name: 'Hover' }).focus()
        await page.waitForTimeout(500)
        await expect(page.locator('.origam-menu__content')).toHaveCount(0)
        await page.keyboard.press('ArrowDown')
        await expect(page.getByRole('menuitem', { name: 'Cut' })).toBeFocused()
    })
})

test('#752 the snackbar action slot can dismiss it', async ({ page }) => {
    await openFixture(page, 'SnackbarSlotsAction')
    await page.getByRole('button', { name: 'Show with action' }).click()
    await expect(page.getByText('Item deleted.')).toBeVisible()
    await page.getByRole('button', { name: 'Undo' }).click()
    await expect(page.getByText('Item deleted.')).toBeHidden()
    await expect(page.getByRole('button', { name: 'Show with action' })).toBeVisible()
})
