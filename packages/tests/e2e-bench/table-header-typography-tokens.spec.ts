import { expect, test, type Page } from '@playwright/test'
import { openBench } from './_support/bench'
import { h, n } from './_support/data-layout-scene'

// #1245 — header-cell letter-spacing / text-transform tokens, Table and DataTable.
// Tokens injected BEFORE the document loads (addInitScript), see CLAUDE.md.
const P = '--origam-table__header-cell---'
// #1727 L5 — migrated from `e2e/table-header-typography-tokens.spec.ts`: the two Histoire
// Variants it opened (Table « Design », DataTable « Prop — showSelect ») are scenes.
const TABLE = {
    scene: n('OrigamTable', {}, [
        h('thead', {}, [h('tr', {}, [h('th', {}, 'Name'), h('th', {}, 'Email')])]),
        h('tbody', {}, [
            h('tr', {}, [h('td', {}, 'Ada Lovelace'), h('td', {}, 'ada@example.com')]),
            h('tr', {}, [h('td', {}, 'Linus Torvalds'), h('td', {}, 'linus@example.com')]),
            h('tr', {}, [h('td', {}, 'Grace Hopper'), h('td', {}, 'grace@example.com')])
        ])
    ])
}
const DATA_TABLE = {
    scene: n('OrigamDataTable', {
        headers: [
            { title: 'ID', key: 'id' },
            { title: 'First name', key: 'firstName' },
            { title: 'Last name', key: 'lastName' },
            { title: 'Age', key: 'age' }
        ],
        items: [
            { id: 1, firstName: 'Alice', lastName: 'Dupont', age: 30 },
            { id: 2, firstName: 'Bob', lastName: 'Martin', age: 25 },
            { id: 3, firstName: 'Claire', lastName: 'Bernard', age: 35 },
            { id: 4, firstName: 'David', lastName: 'Leroy', age: 28 },
            { id: 5, firstName: 'Eve', lastName: 'Moreau', age: 22 }
        ],
        showSelect: true,
        itemValue: 'id'
    })
}

const measure = async (page: Page, target: typeof TABLE, tokens: Record<string, string>) => {
    const css = `.origam-table{${Object.entries(tokens).map(([k, v]) => `${P}${k}:${v}`).join(';')}}`
    await page.addInitScript(c => {
        document.addEventListener('DOMContentLoaded', () => {
            const s = document.createElement('style')
            s.textContent = c
            document.head.appendChild(s)
        })
    }, css)
    await openBench(page, target.scene)
    const th = page.locator('.origam-table th').first()
    await expect(th).toBeVisible({ timeout: 12000 })
    return th.evaluate(el => {
        const s = getComputedStyle(el)
        return { ls: s.letterSpacing, tt: s.textTransform }
    })
}

for (const [name, target] of [['Table', TABLE], ['DataTable', DATA_TABLE]] as const) {
    test.describe(`${name} header typography tokens (#1245)`, () => {
        test.setTimeout(45000)

        test('defaults are unchanged', async ({ page }) => {
            expect(await measure(page, target, {})).toEqual({ ls: 'normal', tt: 'none' })
        })

        test('each token has a measured effect', async ({ page }) => {
            expect(await measure(page, target, { 'letter-spacing': '3px', 'text-transform': 'uppercase' }))
                .toEqual({ ls: '3px', tt: 'uppercase' })
        })
    })
}
