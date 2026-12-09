import { expect, test } from '@playwright/test'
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
