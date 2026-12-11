import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * #1018 — fontFamily / fontSize / fontWeight / lineHeight / letterSpacing accept a
 * `var()` (or any free CSS value) emitted verbatim; avant, elle etait enveloppee
 * dans un second `var(--origam-font__x---var(...))` non declare, donc jetee.
 * Chaque cas compare la valeur var() a la marche equivalente, en vrai navigateur.
 */
const CASES = [
    ['fontFamily', 'font__family---mono', 'mono'],
    ['fontSize', 'font__size---3xl', '3xl'],
    ['fontWeight', 'font__weight---black', 'black'],
    ['lineHeight', 'font__lineHeight---loose', 'loose'],
    ['letterSpacing', 'font__letterSpacing---widest', 'widest']
] as const

const read = (page: import('@playwright/test').Page, css: string) =>
    page.locator('.origam-title').first().evaluate((el, k) => (getComputedStyle(el) as any)[k], css)

test.describe('useTypography var() verbatim (#1018)', () => {
    for (const [prop, token, rung] of CASES) {
        test(`${prop}: var(--origam-${token}) == rung "${rung}"`, async ({ page }) => {
            await openBench(page, instance('OrigamTitle', { text: 'Title', [prop]: rung }))
            const expected = await read(page, prop)
            await openBench(page, instance('OrigamTitle', { text: 'Title', [prop]: `var(--origam-${token})` }))
            await expect.poll(() => read(page, prop)).toBe(expected)
        })
    }
})
