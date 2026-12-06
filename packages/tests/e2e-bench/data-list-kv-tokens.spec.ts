import { expect, test, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * #1267 — the kv row / key / value tokens. Tokens are injected as a stylesheet
 * BEFORE the document loads (addInitScript), then the instance is switched to
 * `mode: 'kv'` on the mounted component.
 *
 * Migrated from `e2e/data-list-kv-tokens.spec.ts` (#1727, L7b): the `Mode`
 * HstSelect of the `Functional` Variant becomes `setProps` (mode + the kv items
 * the story swaps in with it).
 */
const P = '--origam-data-list__kv---'

const KV_ITEMS = [
    { key: 'Status', value: 'Active' },
    { key: 'Owner', value: 'Arnaud Martin' },
    { key: 'Created at', value: 'Apr 12, 2026' },
    { key: 'Priority', value: 'High' }
]

const BASIC_ITEMS = [
    { title: { text: 'Status' }, text: [{ text: 'Active' }] },
    { title: { text: 'Created' }, text: [{ text: '2024-01-15' }] },
    { title: { text: 'Owner' }, text: [{ text: 'Alice Dupont' }] },
    { title: { text: 'Priority' }, text: [{ text: 'High' }] }
]

const measure = async (page: Page, tokens: Record<string, string>) => {
    const css = `.origam-data-list{${Object.entries(tokens).map(([k, v]) => `${P}${k}:${v}`).join(';')}}`
    await page.addInitScript(c => {
        document.addEventListener('DOMContentLoaded', () => {
            const s = document.createElement('style')
            s.textContent = c
            document.head.appendChild(s)
        })
    }, css)
    await openBench(page, instance('OrigamDataList', { items: BASIC_ITEMS, mode: 'avatar' }, { id: 'list' }))
    await setProps(page, 'list', { mode: 'kv', items: KV_ITEMS })

    const row = page.locator('.origam-data-list__kv-row').first()
    await expect(row).toBeVisible()
    return row.evaluate(el => {
        const r = getComputedStyle(el)
        const k = getComputedStyle(el.querySelector('.origam-data-list__kv-key')!)
        const v = getComputedStyle(el.querySelector('.origam-data-list__kv-value')!)
        return {
            cols: r.gridTemplateColumns.split(' ').length, rowGap: r.rowGap, padL: r.paddingLeft,
            radius: r.borderTopLeftRadius, bg: r.backgroundColor, borderW: r.borderBottomWidth,
            ls: k.letterSpacing, tt: k.textTransform, fw: v.fontWeight, fvn: v.fontVariantNumeric
        }
    })
}

test.describe('OrigamDataList kv tokens (#1267)', () => {
    test('defaults are unchanged', async ({ page }) => {
        const m = await measure(page, {})
        expect(m).toMatchObject({
            cols: 2, rowGap: 'normal', padL: '0px', radius: '0px',
            bg: 'rgba(0, 0, 0, 0)', borderW: '1px', ls: 'normal', tt: 'none', fvn: 'normal'
        })
    })

    test('each token has a measured effect', async ({ page }) => {
        const m = await measure(page, {
            'row-columns': '1fr', 'row-gap': '2px', 'row-padding-inline': '9px', 'row-radius': '7px',
            'row-background': 'rgb(1, 2, 3)', 'row-border-width': '3px', 'key-letter-spacing': '2px',
            'key-text-transform': 'uppercase', 'value-font-weight': '700',
            'value-font-variant-numeric': 'tabular-nums'
        })
        expect(m).toMatchObject({
            cols: 1, rowGap: '2px', padL: '9px', radius: '7px', bg: 'rgb(1, 2, 3)', borderW: '3px',
            ls: '2px', tt: 'uppercase', fw: '700', fvn: 'tabular-nums'
        })
    })
})
