import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import { measure, setMode } from './_support/contrast'

/**
 * #1761 — surfaces et jetons de graphiques. Verdicts navigateur (jsdom ne résout pas `var()`).
 */
const CHART_TOKENS = [
    ['--origam-chart-pareto__tick-label---fill', '--origam-color__text---secondary'],
    ['--origam-chart-pareto__grid---stroke', '--origam-color__border---subtle'],
    ['--origam-chart-pareto__axis---stroke', '--origam-color__border---default'],
    ['--origam-chart-variwide__tick-label---fill', '--origam-color__text---secondary'],
    ['--origam-chart-streamgraph__axis-label---fill', '--origam-color__text---secondary']
]

test('#1761 — chart-pareto / variwide / streamgraph : en sombre, étiquettes et grille suivent les jetons sémantiques', async ({ page }) => {
    await openBench(page, instance('OrigamBtn', { text: 'probe' }, { id: 'probe' }))
    await setMode(page, 'dark')
    const rows = await measure<Array<{ tok: string, got: string, want: string }>>(page, `(P) => ${JSON.stringify(CHART_TOKENS)}.map(([tok, sem]) => {
        const a = document.createElement('div'); a.style.color = 'var(' + tok + ')'
        const b = document.createElement('div'); b.style.color = 'var(' + sem + ')'
        document.body.append(a, b)
        const out = { tok, got: getComputedStyle(a).color, want: getComputedStyle(b).color }
        a.remove(); b.remove()
        return out
    })`)
    for (const r of rows) expect(r.got, r.tok).toBe(r.want)
})

test('#1761 — DataList : `border` sans `borderColor` prend le jeton subtil, pas l\'encre', async ({ page }) => {
    await openBench(page, instance('OrigamDataList', { border: true, items: [] }, { id: 'dl' }))
    const got = await page.locator('.origam-data-list').first().evaluate(el => getComputedStyle(el).borderTopColor)
    const want = await measure<string>(page, `() => { const d = document.createElement('div'); d.style.color = 'var(--origam-color__border---subtle)'; document.body.append(d); const c = getComputedStyle(d).color; d.remove(); return c }`)
    expect(got).toBe(want)
})

test('#1761 — Table / DataTable : `bgColor` peint le fond', async ({ page }) => {
    await openBench(page, instance('OrigamTable', { bgColor: 'primary' }, { id: 'tb' }))
    const got = await page.locator('.origam-table').first().evaluate(el => getComputedStyle(el).backgroundColor)
    const want = await measure<string>(page, `() => { const d = document.createElement('div'); d.style.backgroundColor = 'var(--origam-color__action--primary---bg)'; document.body.append(d); const c = getComputedStyle(d).backgroundColor; d.remove(); return c }`)
    expect(got).toBe(want)
})
