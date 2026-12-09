import { expect, test, type Page } from '@playwright/test'
import { openBench } from './_support/bench'
import { btn, GROUP_DEFAULT } from './_support/btn-scenes'

/**
 * #1875 — a BtnGroup's radius follows the button's, in light AND dark.
 *
 * `--origam-btn-group---border-radius` was declared twice: in the sheets
 * (`var(--origam-radius---lg)`, (0,2,0) in dark) and in OrigamBtnGroup's own
 * `:root` block (`var(--origam-btn---border-radius)`). In light the component
 * won by source order; in dark the sheet won by specificity, so a theme that
 * moves only the button radius was followed in light and ignored in dark.
 *
 * The theme is injected before load, on `:root:root[data-theme][data-mode]`
 * like a real brand, with a button radius (xl = 20px) different from lg (12px).
 */
for (const mode of ['light', 'dark']) {
    test(`group radius == button radius under a themed button radius (${mode})`, async ({ page }) => {
        await page.addInitScript(() => {
            document.addEventListener('DOMContentLoaded', () => {
                const s = document.createElement('style')
                s.textContent = ':root:root[data-theme="probe"][data-mode] { --origam-radius---lg: 8px; --origam-radius---xl: 20px; --origam-btn---border-radius: var(--origam-radius---xl); }'
                document.head.appendChild(s)
            })
        })
        await openBench(page, GROUP_DEFAULT)
        // The bench pins its own attributes at boot; the brand axes are set once it has rendered.
        const read = await page.evaluate(m => {
            document.documentElement.setAttribute('data-theme', 'probe')
            document.documentElement.setAttribute('data-mode', m)
            const g = getComputedStyle(document.querySelector('.origam-btn-group')!)
            const h = getComputedStyle(document.documentElement); return { mode: document.documentElement.dataset.mode, btnTok: h.getPropertyValue('--origam-btn---border-radius').trim(), xl: h.getPropertyValue('--origam-radius---xl').trim(), cls: document.querySelector('.origam-btn-group')!.className, group: g.borderTopLeftRadius, token: g.getPropertyValue('--origam-btn-group---border-radius').trim() }
        }, mode)
        expect(read.mode).toBe(mode)
        expect(read, JSON.stringify(read)).toMatchObject({ group: '20px' })
    })
}

test('btn (standalone) radius is untouched', async ({ page }) => {
    await openBench(page, btn({ text: 'B' }))
    expect(await page.locator('.origam-btn').first().evaluate(e => getComputedStyle(e).borderTopLeftRadius)).toBe('12px')
})

/**
 * #1875 (suite) — the group's border width / style / colour follow the button's
 * tokens too, in light and dark. Same double declaration as the radius.
 */
const BORDER_THEME = ':root:root[data-theme="probe"][data-mode] { --origam-btn---border-width: 3px; --origam-btn---border-color: rgb(255, 0, 128); }'
const BORDERED = { ...GROUP_DEFAULT, props: { ...GROUP_DEFAULT.props, border: true } }
const readBorder = (page: Page, mode: string, themed: boolean) => page.evaluate(([m, t]) => {
    if (t) document.documentElement.setAttribute('data-theme', 'probe')
    document.documentElement.setAttribute('data-mode', m as string)
    const g = getComputedStyle(document.querySelector('.origam-btn-group')!)
    return { w: g.borderTopWidth, st: g.borderTopStyle, c: g.borderTopColor }
}, [mode, themed] as const)

for (const mode of ['light', 'dark']) {
    test(`group border follows the themed button border (${mode})`, async ({ page }) => {
        await page.addInitScript(css => {
            document.addEventListener('DOMContentLoaded', () => {
                const s = document.createElement('style')
                s.textContent = css
                document.head.appendChild(s)
            })
        }, BORDER_THEME)
        // No `border` prop here: it pins the width to `thin` on purpose and would mask the token.
        await openBench(page, GROUP_DEFAULT)
        expect(await readBorder(page, mode, true)).toMatchObject({ w: '3px', c: 'rgb(255, 0, 128)' })
    })

    test(`no theme: group default border is reported (${mode})`, async ({ page }) => {
        await openBench(page, BORDERED)
        const group = await readBorder(page, mode, false)
        console.log(`DEFAULT ${mode}`, JSON.stringify(group))
        expect(group.st).toBe('solid')
    })
}
