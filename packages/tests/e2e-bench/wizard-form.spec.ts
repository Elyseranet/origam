import { expect, test, type Page } from '@playwright/test'
import { fixtureEvents, hst, openFixture } from './_support/fixture'

/**
 * OrigamWizardForm (#1712) — OrigamStepper + one OrigamForm per step.
 * One fixture, three steps: two required fields, an async rule, a summary.
 */
const open = (page: Page, props: Record<string, unknown> = {}) => openFixture(page, 'WizardFormBench', props)
const wizard = (page: Page) => page.locator('.origam-wizard-form')
const step = (page: Page, index: number) => page.locator(`[data-cy="wizard-step-${index}"]`)
const next = (page: Page, index: number) => step(page, index).locator('[data-cy="wizard-next"]')
const prev = (page: Page, index: number) => step(page, index).locator('[data-cy="wizard-prev"]')
const header = (page: Page, index: number) => page.locator(`[data-cy="stepper-item-${index}"]`)
const input = (page: Page, name: string) => page.locator(`[data-cy="wizard-step-${name === 'company' ? 1 : 0}"] input[name="${name}"]`)
const events = (page: Page, name: string) => fixtureEvents(page).filter({ hasText: name })

const fillFirstStep = async (page: Page) => {
    await input(page, 'name').fill('Ada')
    await input(page, 'email').fill('ada@example.org')
}

test.describe('OrigamWizardForm', () => {
    test('items and slots: one header and one panel per step, only the first one shown', async ({ page }) => {
        await open(page)
        await expect(page.locator('.origam-stepper-item__title')).toHaveText(['Account', 'Company', 'Summary'])
        await expect(step(page, 0)).toBeVisible()
        await expect(step(page, 1)).toBeHidden()
        await expect(prev(page, 0)).toHaveCount(0)
        await expect(next(page, 0)).toHaveText('Next')
    })

    test('an invalid step blocks and focuses the first error', async ({ page }) => {
        await open(page)
        await input(page, 'name').fill('Ada')
        await next(page, 0).click()
        await expect(input(page, 'email')).toBeFocused()
        await expect(step(page, 0)).toBeVisible()
        await expect(events(page, 'update:step')).toHaveCount(0)
    })

    test('forward, back and submit: values survive, focus follows', async ({ page }) => {
        await open(page)
        await fillFirstStep(page)
        await input(page, 'email').press('Enter')
        await expect(step(page, 1)).toBeFocused()
        await expect(events(page, 'update:step')).toHaveAttribute('data-payload', '1')

        await prev(page, 1).click()
        await expect(step(page, 0)).toBeFocused()
        await expect(input(page, 'name')).toHaveValue('Ada')

        await next(page, 0).click()
        await input(page, 'company').fill('Engines')
        await next(page, 1).click()
        await expect(next(page, 1)).toHaveAttribute('aria-busy', 'true')
        await expect(page.locator('[data-cy="summary"]')).toHaveText('Ada / Engines')

        await expect(next(page, 2)).toHaveText('Finish')
        await next(page, 2).click()
        await expect(next(page, 2)).toHaveAttribute('aria-busy', 'true')
        await expect(events(page, 'submit')).toHaveCount(1)
        await expect(events(page, 'submit')).toHaveAttribute('data-payload', /"company":"Engines"/)
        await expect(events(page, 'update:modelValue').first()).toHaveAttribute('data-payload', /"name":"Ada"/)
    })

    /* Sync rules on purpose: with an async one the second click would be swallowed by `busy`. */
    const openLastStep = async (page: Page) => {
        await open(page, { syncRules: true })
        await fillFirstStep(page)
        await next(page, 0).click()
        await input(page, 'company').fill('Engines')
        await next(page, 1).click()
        await expect(step(page, 2)).toBeFocused()
    }

    test('a double click moves one step and submits once', async ({ page }) => {
        await open(page, { syncRules: true })
        await fillFirstStep(page)
        await next(page, 0).dblclick()
        await expect(step(page, 1)).toBeVisible()
        await expect(events(page, 'update:step')).toHaveCount(1)

        await openLastStep(page)
        await next(page, 2).dblclick()
        await expect(events(page, 'submit')).toHaveCount(1)
    })

    test('two separate clicks without loading submit twice', async ({ page }) => {
        await openLastStep(page)
        await next(page, 2).evaluate((button) => button.addEventListener('click', (e) => {
            button.dataset.details = `${button.dataset.details ?? ''}${(e as MouseEvent).detail}`
        }))
        await next(page, 2).click()
        await expect(events(page, 'submit')).toHaveCount(1)
        await next(page, 2).click()
        await expect(events(page, 'submit')).toHaveCount(2)
        await expect(next(page, 2)).toHaveAttribute('data-details', '11')
    })

    test('keyboard: Enter and Space submit, a held Enter submits once', async ({ page }) => {
        await openLastStep(page)
        await next(page, 2).focus()
        await page.keyboard.down('Enter')
        await page.keyboard.down('Enter')
        await page.keyboard.down('Enter')
        await page.keyboard.up('Enter')
        await expect(events(page, 'submit')).toHaveCount(1)
        await page.keyboard.press('Space')
        await expect(events(page, 'submit')).toHaveCount(2)
        await page.keyboard.press('Enter')
        await expect(events(page, 'submit')).toHaveCount(3)
    })

    test('loading: nothing is submitted, by click or keyboard', async ({ page }) => {
        await openLastStep(page)
        await hst(page, 'loading', true)
        await expect(next(page, 2)).toHaveAttribute('aria-busy', 'true')
        await next(page, 2).click({ force: true })
        await next(page, 2).press('Enter')
        await next(page, 2).press('Space')
        await hst(page, 'loading', false)
        await expect(next(page, 2)).not.toHaveAttribute('aria-busy', 'true')
        await expect(events(page, 'submit')).toHaveCount(0)
    })

    test('an async rule blocks until it resolves', async ({ page }) => {
        await open(page)
        await fillFirstStep(page)
        await next(page, 0).click()
        await input(page, 'company').fill('taken')
        await next(page, 1).click()
        await expect(step(page, 1)).toContainText('Already taken')
        await expect(input(page, 'company')).toBeFocused()
    })

    test('clickable: headers jump, a forward jump stops on the first invalid step', async ({ page }) => {
        await open(page)
        await expect(page.locator('button.origam-stepper-item')).toHaveCount(0)
        await hst(page, 'clickable', true)
        await header(page, 2).click()
        await expect(input(page, 'name')).toBeFocused()

        await fillFirstStep(page)
        await header(page, 2).click()
        await expect(input(page, 'company')).toBeFocused()
        await expect(step(page, 1)).toBeVisible()
        await header(page, 0).click()
        await expect(step(page, 0)).toBeVisible()
    })

    test('step drives the active step; finish sends back to an invalid earlier step', async ({ page }) => {
        await open(page, { step: 2 })
        await expect(step(page, 2)).toBeVisible()
        await next(page, 2).click()
        await expect(input(page, 'name')).toBeFocused()
        await expect(events(page, 'submit')).toHaveCount(0)
    })

    test('loading marks the current actions busy', async ({ page }) => {
        await open(page, { step: 1 })
        await expect(prev(page, 1)).toBeEnabled()
        await hst(page, 'loading', true)
        await expect(prev(page, 1)).toBeDisabled()
        await expect(next(page, 1)).toHaveAttribute('aria-busy', 'true')
    })

    test('disabled and readonly reach the fields', async ({ page }) => {
        await open(page)
        await expect(input(page, 'name')).toBeEditable()
        await hst(page, 'readonly', true)
        await expect(input(page, 'name')).not.toBeEditable()
        await hst(page, 'readonly', false)
        await hst(page, 'disabled', true)
        await expect(input(page, 'name')).toBeDisabled()
    })

    test('fastFail stops at the first invalid field', async ({ page }) => {
        const errors = page.locator('[data-cy="wizard-step-0"] .origam-input--error')

        await open(page)
        await next(page, 0).click()
        await expect(errors).toHaveCount(2)

        await open(page, { fastFail: true })
        await next(page, 0).click()
        await expect(errors).toHaveCount(1)
    })

    test('validateOn: "submit" stays quiet while typing', async ({ page }) => {
        const errors = page.locator('[data-cy="wizard-step-0"] .origam-input--error')

        await open(page)
        await input(page, 'name').fill('a')
        await input(page, 'name').fill('')
        await input(page, 'email').focus()
        await expect(errors).toHaveCount(1)

        await open(page, { validateOn: 'submit' })
        await input(page, 'name').fill('a')
        await input(page, 'name').fill('')
        await input(page, 'email').focus()
        await expect(errors).toHaveCount(0)
    })

    test('stepper appearance props', async ({ page }) => {
        await open(page)
        const stepper = page.locator('.origam-stepper')
        await expect(wizard(page)).toHaveCSS('flex-direction', 'column')
        await expect(page.locator('.origam-stepper__connector')).toHaveCount(2)
        await expect(page.locator('.origam-stepper-item--colored')).toHaveCount(0)

        await hst(page, 'orientation', 'vertical')
        await expect(wizard(page)).toHaveCSS('flex-direction', 'row')
        await expect(stepper).toHaveClass(/origam-stepper--vertical/)

        await hst(page, 'showConnectors', false)
        await expect(page.locator('.origam-stepper__connector')).toHaveCount(0)

        await hst(page, 'color', 'success')
        await expect(page.locator('.origam-stepper-item--colored')).toHaveCount(3)

        await hst(page, 'size', 'small')
        await expect(stepper).toHaveClass(/origam-stepper--size-small/)

        await hst(page, 'density', 'compact')
        await expect(stepper).toHaveClass(/origam-stepper--density-compact/)
    })

    test('id, class and style land on the root', async ({ page }) => {
        await open(page, { id: 'signup', class: 'my-wizard', style: 'opacity: 0.5' })
        await expect(wizard(page)).toHaveAttribute('id', 'signup')
        await expect(wizard(page)).toHaveClass(/my-wizard/)
        await expect(wizard(page)).toHaveCSS('opacity', '0.5')
    })
})
