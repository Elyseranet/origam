import { expect, test } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * #1307 — at rest, `<OrigamAlert>` must carry neither `--hover` nor `--active`
 * and paint its intent's `bg` token as-is. Pre-fix `hover` defaulted to `true`
 * (forced) and `modelValue` (visibility) fed the "active" state, so the fill
 * was darkened by `bgHover` / `bgActive` without any interaction.
 *
 * Migrated from `e2e/alert-rest-state.spec.ts` (#1727, L7b): the `Status`
 * HstSelect of the `Design` Variant becomes `setProps` on the mounted instance.
 */
test.describe('OrigamAlert — resting state (#1307)', () => {
    test('status="error": no hover/active class, background = danger bg token; hover still engages on mouseenter', async ({ page }) => {
        await openBench(page, instance('OrigamAlert', { text: 'Alert message.', title: 'Alert title' }, { id: 'alert' }))
        await setProps(page, 'alert', { status: 'error' })

        const alert = page.locator('.origam-alert').first()
        await expect(alert).toBeVisible()

        await expect(alert).not.toHaveClass(/origam-alert--hover/)
        await expect(alert).not.toHaveClass(/origam-alert--active/)

        const read = () => alert.evaluate((el) => {
            const probe = document.createElement('div')
            probe.style.backgroundColor = 'var(--origam-color__feedback--danger---bg)'
            el.parentElement!.appendChild(probe)
            const expected = getComputedStyle(probe).backgroundColor
            probe.remove()
            return { actual: getComputedStyle(el).backgroundColor, expected }
        })

        await page.mouse.move(0, 0)
        await expect.poll(async () => { const r = await read(); return r.actual === r.expected }).toBe(true)
        expect((await read()).expected).not.toBe('rgba(0, 0, 0, 0)')

        await alert.hover()
        await expect(alert).toHaveClass(/origam-alert--hover/)
    })

    test('badge (same pattern): visibility is not a pressed state — pill paints its intent bg token at rest', async ({ page }) => {
        await openBench(page, instance('html:div', { style: 'display: inline-flex; padding: 16px' }, {
            id: 'host',
            children: {
                default: [instance('OrigamBadge', { bgColor: 'primary', content: 3, modelValue: true, location: 'top right' }, {
                    id: 'badge',
                    children: { default: [instance('OrigamAvatar', { text: 'AP' }, { id: 'avatar' })] }
                })]
            }
        }))

        const pill = page.locator('.origam-badge__badge').first()
        await expect(pill).toBeVisible()

        const { actual, expected } = await pill.evaluate((el) => {
            const probe = document.createElement('div')
            probe.style.backgroundColor = 'var(--origam-color__action--primary---bg)'
            el.parentElement!.appendChild(probe)
            const expected = getComputedStyle(probe).backgroundColor
            probe.remove()
            return { actual: getComputedStyle(el).backgroundColor, expected }
        })
        expect(expected).not.toBe('rgba(0, 0, 0, 0)')
        expect(actual).toBe(expected)
    })
})
