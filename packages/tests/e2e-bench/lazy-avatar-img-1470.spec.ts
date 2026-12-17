import { expect, test } from '@playwright/test'
import { openBench } from './_support/bench'
import { n } from './_support/data-layout-scene'

/**
 * #1470 — OrigamAvatar and OrigamImg are loaded on demand where they are an optional branch
 * (Btn, Radio via Input, Avatar's image). The bench host imports everything, so the skipped chunk
 * is measured on a minimal Vite build (see the PR); this spec pins that the branches still render
 * and that the loading spinner, which stays static, is there on first paint.
 */
const IMG = 'data:image/gif;base64,R0lGODlhAQABAAAAACw='

test.describe('Lazy Avatar / Img (#1470)', () => {
    test('a Btn with prepend-avatar renders the avatar and its image', async ({ page }) => {
        await openBench(page, n('OrigamBtn', { text: 'Go', prependAvatar: IMG }), true)
        await expect(page.locator('.origam-btn .origam-avatar')).toBeVisible({ timeout: 12000 })
        await expect(page.locator('.origam-btn .origam-avatar img')).toHaveAttribute('src', IMG)
    })

    test('a loading Btn shows its spinner at once', async ({ page }) => {
        await openBench(page, n('OrigamBtn', { text: 'Go', loading: true }), true)
        await expect(page.locator('.origam-btn .origam-progress').first()).toBeAttached()
    })

    test('a Radio with an avatar renders it', async ({ page }) => {
        await openBench(page, n('OrigamRadio', { value: 1, label: 'One', prependAvatar: IMG }), true)
        await expect(page.locator('.origam-radio .origam-avatar')).toBeVisible({ timeout: 12000 })
    })

    test('an Avatar with an image renders the img, a text Avatar its text', async ({ page }) => {
        await openBench(page, n('OrigamAvatar', { image: IMG }), true)
        await expect(page.locator('.origam-avatar img')).toBeAttached({ timeout: 12000 })
        await openBench(page, n('OrigamAvatar', { text: 'AB' }), true)
        await expect(page.locator('.origam-avatar')).toHaveText('AB')
    })
})
