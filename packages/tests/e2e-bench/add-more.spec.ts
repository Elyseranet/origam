import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * OrigamAddMore — add, remove, bounds, labels, focus, stable keys, announcement, disabled/readonly,
 * slots. The host is the `test:AddMore` fixture (3 people at start).
 */
const open = async (page: Page, props: Record<string, unknown> = {}): Promise<Page> => {
    await openBench(page, instance('test:AddMore', props, { id: 'am' }))
    await expect(page.locator('.origam-add-more')).toBeVisible({ timeout: 30000 })
    return page
}

const groups = (page: Page) => page.locator('.origam-add-more__item')
const inputs = (page: Page) => page.locator('.origam-add-more__item input')
const add = (page: Page) => page.locator('[data-cy="add-more-add"]')
const removes = (page: Page) => page.locator('[data-cy="add-more-remove"]')
const model = async (page: Page) => JSON.parse((await page.locator('[data-cy="add-more-model"]').textContent())!)
const names = async (page: Page) => (await model(page)).map((person: { name: string }) => person.name)

test.describe('OrigamAddMore', () => {
    test.setTimeout(90000)

    test('add appends a group built by itemFactory, focuses its field and announces it', async ({ page }) => {
        await open(page, { factoryName: 'new' })
        await expect(groups(page)).toHaveCount(3)
        await add(page).click()
        await expect(groups(page)).toHaveCount(4)
        expect(await names(page)).toEqual(['Ada', 'Grace', 'Linus', 'new'])
        await expect(inputs(page).nth(3)).toBeFocused()
        await expect(page.getByRole('status').filter({ hasText: 'Item 4 added.' })).toHaveCount(1)
    })

    test('removing the 2nd group keeps the others, their DOM nodes and focuses the neighbour', async ({ page }) => {
        await open(page)
        // a DOM-only mark follows the node: it survives only if the keys do not shift
        await inputs(page).nth(2).evaluate((el) => el.setAttribute('data-mark', 'third'))
        await removes(page).nth(1).click()
        expect(await names(page)).toEqual(['Ada', 'Linus'])
        await expect(inputs(page).nth(1)).toHaveAttribute('data-mark', 'third')
        await expect(inputs(page).nth(1)).toHaveValue('Linus')
        await expect(inputs(page).nth(1)).toBeFocused()
        await expect(page.getByRole('status').filter({ hasText: 'Item 2 removed.' })).toHaveCount(1)
    })

    test('removing the last one focuses the previous, removing them all focuses the add button', async ({ page }) => {
        await open(page)
        await removes(page).nth(2).click()
        await expect(inputs(page).nth(1)).toBeFocused()
        await removes(page).nth(1).click()
        await removes(page).nth(0).click()
        await expect(groups(page)).toHaveCount(0)
        await expect(add(page)).toBeFocused()
    })

    test('keyboard: Enter on a remove button removes, and no button submits the form', async ({ page }) => {
        await open(page)
        await removes(page).nth(0).press('Enter')
        await expect(groups(page)).toHaveCount(2)
        await add(page).press('Space')
        await expect(groups(page)).toHaveCount(3)
        await expect(page.locator('[data-cy="add-more-submits"]')).toHaveText('0')
    })

    test('update() replaces one entry', async ({ page }) => {
        await open(page)
        await page.locator('[data-cy="add-more-update-1"]').click()
        expect(await names(page)).toEqual(['Ada', 'updated', 'Linus'])
    })

    test('max disables add, min disables remove', async ({ page }) => {
        await open(page, { min: 2, max: 4 })
        await expect(add(page)).toBeEnabled()
        await add(page).click()
        await expect(add(page)).toBeDisabled()
        await setProps(page, 'am', { max: 5 })
        await expect(add(page)).toBeEnabled()
        await removes(page).nth(0).click()
        await removes(page).nth(0).click()
        await expect(groups(page)).toHaveCount(2)
        await expect(removes(page).nth(0)).toBeDisabled()
    })

    test('a min above the model length fills it with itemFactory', async ({ page }) => {
        await open(page, { min: 5, factoryName: 'min' })
        await expect(groups(page)).toHaveCount(5)
        expect(await names(page)).toEqual(['Ada', 'Grace', 'Linus', 'min', 'min'])
    })

    test('group and button names: default, itemLabel, addLabel, removeLabel', async ({ page }) => {
        await open(page)
        await expect(page.getByRole('group', { name: 'Item 2' })).toHaveCount(1)
        await expect(removes(page).nth(1)).toHaveAccessibleName('Remove Item 2')
        await expect(add(page)).toHaveText('Add more')
        await setProps(page, 'am', { itemLabel: 'Person', addLabel: 'Invite', removeLabel: 'Drop' })
        await expect(page.getByRole('group', { name: 'Person 2' })).toHaveCount(1)
        await expect(add(page)).toHaveText('Invite')
        await expect(removes(page).nth(1)).toHaveText('Drop')
        await expect(removes(page).nth(1)).toHaveAccessibleName('Drop Person 2')
    })

    test('disabled disables fields and buttons; readonly keeps fields focusable but read only', async ({ page }) => {
        await open(page)
        await setProps(page, 'am', { disabled: true })
        await expect(inputs(page).nth(0)).toBeDisabled()
        await expect(add(page)).toBeDisabled()
        await expect(removes(page).nth(0)).toBeDisabled()
        await setProps(page, 'am', { disabled: false, readonly: true })
        await expect(inputs(page).nth(0)).toBeEnabled()
        await expect(inputs(page).nth(0)).toHaveAttribute('readonly', '')
        await expect(add(page)).toBeDisabled()
        await expect(removes(page).nth(0)).toBeDisabled()
    })

    test('id, class and style reach the root', async ({ page }) => {
        await open(page, { id: 'people', class: 'my-repeater', style: 'max-width: 300px' })
        const root = page.locator('.origam-add-more')
        await expect(root).toHaveAttribute('id', 'people')
        await expect(root).toHaveClass(/my-repeater/)
        await expect(root).toHaveCSS('max-width', '300px')
    })

    test('actions and item-actions slots replace the default buttons', async ({ page }) => {
        await open(page, { customActions: true })
        await expect(add(page)).toHaveCount(0)
        await expect(removes(page)).toHaveCount(0)
        await page.locator('[data-cy="add-more-custom-remove-0"]').click()
        await expect(groups(page)).toHaveCount(2)
        await page.locator('[data-cy="add-more-custom-add"]').click()
        await expect(groups(page)).toHaveCount(3)
    })

    test('layout: tokens space the groups, the fieldset has no UA chrome, the status is not painted', async ({ page }) => {
        await open(page)
        await expect(page.locator('.origam-add-more')).toHaveCSS('row-gap', '16px')
        await expect(groups(page).first()).toHaveCSS('border-top-width', '0px')
        await expect(groups(page).first()).toHaveCSS('padding-top', '0px')
        await expect(page.locator('.origam-add-more__status')).toHaveCSS('position', 'absolute')
    })
})
