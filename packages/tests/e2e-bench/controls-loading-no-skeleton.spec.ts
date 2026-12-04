import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/*********************************************************
 * Lot 2a (#1080) - a control mid-action keeps its content
 *
 * @description
 * The fixed `Loading` Variant of Btn, Switch, Field, TextField, Select and
 * TextareaField (#1076 point 6) lives in the `ControlsLoadingScenes` bench
 * fixture, one `variant` per control.
 *
 * @description
 * Real browser, because jsdom never resolves `var()` nor computes an
 * accessible name. A/B: run against the parent commit, the Btn assertions
 * on `aria-disabled`, the click guard and the duplicated class fail.
 ********************************************************/

const openLoading = (page: import('@playwright/test').Page, variant: 'btn' | 'switch' | 'field' | 'text-field' | 'select' | 'textarea-field') =>
    openBench(page, instance('test:ControlsLoadingScenes', { variant }))

test.describe('OrigamBtn - action in flight', () => {
    test('keeps its accessible name, busy + aria-disabled, focus, a single --loading class', async ({ page }) => {
        await openLoading(page, 'btn')
        const sandbox = page
        const btn = sandbox.locator('[data-cy="btn-loading-circular-override"]')
        await expect(btn).toBeVisible({ timeout: 12000 })

        // Accessible name = the label, nothing else (no "Loading...").
        await expect(btn).toMatchAriaSnapshot('- button "Circular"')

        await expect(btn).toHaveAttribute('aria-busy', 'true')
        await expect(btn).toHaveAttribute('aria-disabled', 'true')
        expect(await btn.getAttribute('disabled')).toBeNull()

        const shape = await btn.evaluate((el) => ({
            loadingClassCount: (el.getAttribute('class') ?? '').split(/\s+/).filter((c) => c === 'origam-btn--loading').length,
            hasDiv: !!el.querySelector('div'),
            skeleton: !!el.querySelector('.origam-skeleton')
        }))
        expect(shape).toEqual({ loadingClassCount: 1, hasDiv: false, skeleton: false })

        // Not `disabled`: the button can take focus and keeps it.
        await btn.focus()
        expect(await btn.evaluate((el) => el === el.ownerDocument.activeElement)).toBe(true)
    })

    // #1086 - the circular spinner REPLACES a prepend icon (same box, width unchanged) and is ADDED before the label otherwise.
    const loadingVsIdle = (btn: import('@playwright/test').Locator) => btn.evaluate((el) => {
        const progress = el.querySelector('.origam-btn__progress') as HTMLElement
        const spinner = progress.getBoundingClientRect().width + parseFloat(getComputedStyle(progress).marginInlineEnd)
        const loading = el.getBoundingClientRect().width
        // IDLE clone of the same button (no loader classes, no spinner node) in the same parent.
        const clone = el.cloneNode(true) as HTMLElement
        clone.className = clone.className.split(/\s+/).filter((c) => !/^origam-btn--(loading|loader-|spinner-)/.test(c)).join(' ')
        clone.querySelector('.origam-btn__progress')?.remove()
        el.parentElement!.appendChild(clone)
        const idle = clone.getBoundingClientRect().width
        clone.remove()

        return { loading, idle, spinner }
    })

    test('width is stable with a prepend icon: the spinner takes its place', async ({ page }) => {
        await openLoading(page, 'btn')
        const btn = page.locator('[data-cy="btn-loading-prepend"]')
        await expect(btn).toBeVisible({ timeout: 12000 })
        const w = await loadingVsIdle(btn)
        expect(Math.abs(w.loading - w.idle)).toBeLessThanOrEqual(0.5)
    })

    test('without an icon the button grows by exactly the spinner width + gap', async ({ page }) => {
        await openLoading(page, 'btn')
        const btn = page.locator('[data-cy="btn-loading-circular-override"]')
        await expect(btn).toBeVisible({ timeout: 12000 })
        const w = await loadingVsIdle(btn)
        expect(w.spinner).toBeGreaterThan(0)
        expect(Math.abs(w.loading - (w.idle + w.spinner))).toBeLessThanOrEqual(0.5)
    })

    test('Enter on a busy button does not reach a consumer click handler', async ({ page }) => {
        await openLoading(page, 'btn')
        const sandbox = page
        const btn = sandbox.locator('[data-cy="btn-loading-circular-override"]')
        await expect(btn).toBeVisible({ timeout: 12000 })

        const clicks = await btn.evaluate((el) => {
            let n = 0
            el.addEventListener('click', () => { n++ })
            el.focus()
            ;(el as HTMLElement).click()

            return n
        })
        expect(clicks).toBe(0)
    })
})

test.describe('Switch / Field / TextField / Select / TextareaField - save in flight', () => {
    test('OrigamSwitch keeps its checkbox, checked state and label', async ({ page }) => {
        await openLoading(page, 'switch')
        const sandbox = page
        const sw = sandbox.locator('[data-cy="switch-loading-circular"]')
        await expect(sw).toBeVisible({ timeout: 12000 })
        await expect(sw.locator('input[type="checkbox"]')).toBeChecked()
        await expect(sw).toContainText('Saving switch')
        await expect(sw.locator('.origam-switch__skeleton')).toHaveCount(0)
    })

    for (const [name, variant, cy] of [
        ['OrigamField', 'field', 'field-loading-line'],
        ['OrigamTextField', 'text-field', 'textfield-loading-line'],
        ['OrigamSelect', 'select', 'select-loading-line'],
        ['OrigamTextareaField', 'textarea-field', 'textarea-loading-line']
    ] as const) {
        test(`${name} keeps its input and label mounted`, async ({ page }) => {
            await openLoading(page, variant)
            const sandbox = page
            const root = sandbox.locator(`[data-cy="${cy}"]`)
            await expect(root).toBeVisible({ timeout: 12000 })
            await expect(root.locator('input, textarea').first()).toBeAttached()
            await expect(root.locator('.origam-field__loader')).toBeAttached()
            await expect(root.locator('.origam-field__skeleton, .origam-skeleton')).toHaveCount(0)
            await expect(root).toContainText('Saving')
        })
    }
})
