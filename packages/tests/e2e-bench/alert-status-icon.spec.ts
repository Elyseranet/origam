import { expect, test, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * Regression spec — `<OrigamAlert status="…">` must paint EXACTLY ONE icon in the
 * prepend slot when `statusIconPosition` is unset. Pre-fix three icons rendered
 * (prepend, an empty header placeholder, and the status icon again in append).
 * Fix: `useStatus` defaults an unset position to `'prepend'`, and
 * `OrigamAlert.hasIcon` mirrors the resolved `icon.value`.
 *
 * Migrated from `e2e/alert-status-icon.spec.ts` (#1727, L7b): the `Status`
 * HstSelect of the `Design` Variant becomes `setProps` on the mounted instance.
 */
const openDesignWithStatus = async (page: Page, status: string) => {
    await openBench(page, instance('OrigamAlert', { text: 'Alert message.', title: 'Alert title' }, { id: 'alert' }))
    await setProps(page, 'alert', { status })
    const alert = page.locator('.origam-alert').first()
    await expect(alert).toBeVisible()
    return alert
}

test.describe('OrigamAlert — title line-height aligns with prepend icon', () => {
    test('title vertical centre is within 3px of the prepend-icon vertical centre', async ({ page }) => {
        // Pre-fix the title's line-height token resolved to `loose` (2): a 24px title
        // rendered ~48px tall while the icon stayed at 28px.
        const alert = await openDesignWithStatus(page, 'info')

        const icon = alert.locator('.origam-alert__prepend i.origam-icon').first()
        await expect(icon).toBeVisible()
        const iconBox = await icon.boundingBox()
        const titleBox = await alert.locator('.origam-alert__title').first().boundingBox()

        expect(iconBox).not.toBeNull()
        expect(titleBox).not.toBeNull()

        expect(Math.abs((iconBox!.y + iconBox!.height / 2) - (titleBox!.y + titleBox!.height / 2))).toBeLessThanOrEqual(3)
        expect(titleBox!.height).toBeLessThanOrEqual(36)
    })
})

test.describe('OrigamAlert — status icon: single render, no duplicate, no empty placeholder', () => {
    test('status="info" renders exactly ONE icon (prepend) — no duplicate, no empty header placeholder', async ({ page }) => {
        const alert = await openDesignWithStatus(page, 'info')

        await expect(alert.locator('i.origam-icon')).toHaveCount(1)
        await expect(alert.locator('.origam-alert__prepend i.origam-icon')).toHaveCount(1)

        // the single icon is the resolved status icon (mdi-information for `info`)
        expect(await alert.locator('.origam-alert__prepend i.origam-icon').first().getAttribute('class')).toContain('mdi-information')

        await expect(alert.locator('.origam-alert__header > i.origam-icon')).toHaveCount(0)
        await expect(alert.locator('.origam-alert__append i.origam-icon')).toHaveCount(0)
    })
})
