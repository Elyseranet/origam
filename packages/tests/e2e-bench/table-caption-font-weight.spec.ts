import { expect, test, type Page } from '@playwright/test'
import { openBench } from './_support/bench'
import { h, n } from './_support/data-layout-scene'

// #1283 — --origam-table__caption---font-weight is read by the visible caption.
// Token injected BEFORE the document loads (addInitScript), see CLAUDE.md.
const SCENE = n('OrigamTable', { caption: 'Poule 1', captionVisible: true }, [
    h('thead', {}, [h('tr', {}, [h('th', {}, 'Name')])]),
    h('tbody', {}, [h('tr', {}, [h('td', {}, 'Ada')])])
])

const weight = async (page: Page, token?: string) => {
    if (token) {
        const css = `.origam-table{--origam-table__caption---font-weight:${token}}`
        await page.addInitScript(c => {
            document.addEventListener('DOMContentLoaded', () => {
                const s = document.createElement('style')
                s.textContent = c
                document.head.appendChild(s)
            })
        }, css)
    }
    await openBench(page, SCENE)
    const caption = page.locator('.origam-table__caption--visible')
    await expect(caption).toBeVisible({ timeout: 12000 })
    return caption.evaluate(el => getComputedStyle(el).fontWeight)
}

test.describe('Table caption font-weight token (#1283)', () => {
    test.setTimeout(45000)

    test('default is unchanged (inherits the table weight)', async ({ page }) => {
        expect(await weight(page)).toBe('400')
    })

    test('the token changes the visible caption weight', async ({ page }) => {
        expect(await weight(page, '700')).toBe('700')
    })
})
