import { expect, test } from '@playwright/test'
import { benchUrl, instance, openBench } from './_support/bench'

/**
 * #1727 lot L0, G1 — a scene instance can be an allowlisted native element
 * (`html:<tag>`), its props passed as attributes. This is what the 1 065
 * Variants built on a `div` / `button` / `input` wrapper need.
 */
test.describe('bench — native element instances (G1)', () => {
    test('a native wrapper carries its attributes, its text and a component child', async ({ page }) => {
        await openBench(page, instance('html:div', { id: 'shell', class: 'story-shell', style: 'padding: 7px', 'data-cy': 'wrapper' }, {
            id: 'wrapper',
            children: { default: [instance('OrigamBtn', {}, { id: 'btn', slotContent: 'Inside' })] }
        }))

        const wrapper = page.locator('[data-cy="wrapper"]')
        await expect(wrapper).toHaveAttribute('id', 'shell')
        await expect(wrapper).toHaveClass(/story-shell/)
        await expect(wrapper).toHaveCSS('padding-top', '7px')
        await expect(wrapper.locator('.origam-btn')).toHaveText('Inside')
        await expect(page.locator('[data-playground-instance="wrapper"]')).toHaveCount(1)
    })

    test('slot text renders as text, never as markup', async ({ page }) => {
        await openBench(page, instance('html:p', {}, { id: 'p', slotContent: '<b>not bold</b>' }))

        await expect(page.locator('[data-playground-instance="p"]')).toHaveText('<b>not bold</b>')
        await expect(page.locator('[data-playground-instance="p"] b')).toHaveCount(0)
    })

    test('a void element takes attributes and no content', async ({ page }) => {
        await openBench(page, instance('html:input', { type: 'text', value: 'hello', 'aria-label': 'field' }, { id: 'in', slotContent: 'ignored' }))

        const input = page.locator('input[data-playground-instance="in"]')
        await expect(input).toHaveValue('hello')
        await expect(input).toHaveAttribute('aria-label', 'field')
    })

    test('an event-handler attribute is dropped', async ({ page }) => {
        await openBench(page, instance('html:button', { onclick: 'window.__pwned = 1' }, { id: 'b', slotContent: 'go' }))

        await page.locator('[data-playground-instance="b"]').click()
        expect(await page.evaluate(() => (window as unknown as Record<string, unknown>).__pwned)).toBeUndefined()
        await expect(page.locator('[data-playground-instance="b"]')).not.toHaveAttribute('onclick', /.*/)
    })

    test('an element off the allowlist is refused', async ({ page }) => {
        await page.goto(benchUrl([instance('html:iframe', { src: 'about:blank' })]), { waitUntil: 'domcontentloaded' })

        await expect(page.locator('html')).toHaveAttribute('data-playground-error', 'unknown_component')
    })

    test('outside the bench the same scene is "unknown component"', async ({ page }) => {
        await page.goto(benchUrl([instance('html:div')]).replace('bench=1&', ''), { waitUntil: 'domcontentloaded' })

        await expect(page.locator('html')).toHaveAttribute('data-playground-error', 'unknown_component')
    })
})
