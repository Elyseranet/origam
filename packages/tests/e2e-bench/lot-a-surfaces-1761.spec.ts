import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import { openFixture } from './_support/fixture'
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

const xl = (page: import('@playwright/test').Page) => measure<string>(page, `() => { const d = document.createElement('div'); d.style.boxShadow = 'var(--origam-shadow---xl)'; document.body.append(d); const c = getComputedStyle(d).boxShadow; d.remove(); return c }`)

test('#1753 — Dialog : une seule ombre xl, sur la carte ; la prop `elevation` la change', async ({ page }) => {
    await openFixture(page, 'DialogDesign')
    await page.locator('.origam-btn').first().click()
    await expect(page.locator('.origam-overlay__content')).toBeVisible()
    const read = () => page.evaluate(() => {
        const c = document.querySelector('.origam-overlay__content')!
        return { content: getComputedStyle(c).boxShadow, card: getComputedStyle(c.querySelector('.origam-card')!).boxShadow }
    })
    const before = await read()
    expect(before.content, 'le conteneur n\'en porte plus').toMatch(/^(none|rgba\(0, 0, 0, 0\) 0px 0px 0px 0px)$/)
    expect(before.card, 'la carte porte l\'ombre xl').toBe(await xl(page))
})

test('#1753 — Dialog : elevation="sm" change l\'ombre de la carte', async ({ page }) => {
    await openBench(page, instance('OrigamDialog', { modelValue: true, elevation: 'sm', title: 'T' }, { id: 'dlg' }))
    await expect(page.locator('.origam-overlay__content')).toBeVisible()
    const card = await page.locator('.origam-overlay__content .origam-card').evaluate(el => getComputedStyle(el).boxShadow)
    const sm = await measure<string>(page, `() => { const d = document.createElement('div'); d.style.boxShadow = 'var(--origam-shadow---sm)'; document.body.append(d); const c = getComputedStyle(d).boxShadow; d.remove(); return c }`)
    expect(card).toBe(sm)
})

test('#1761 — Calendar : `bodyBgColor` peint le corps, `bgColor` reste sur la barre d\'outils', async ({ page }) => {
    await openBench(page, instance('OrigamCalendar', { bodyBgColor: 'primary', bgColor: 'success' }, { id: 'cal' }))
    const cal = page.locator('.origam-calendar').first()
    const bg = (sel: string) => cal.locator(sel).first().evaluate(el => getComputedStyle(el).backgroundColor)
    const rootBg = await cal.evaluate(el => getComputedStyle(el).backgroundColor)
    const want = (v: string) => measure<string>(page, `() => { const d = document.createElement('div'); d.style.backgroundColor = 'var(${v})'; document.body.append(d); const c = getComputedStyle(d).backgroundColor; d.remove(); return c }`)
    expect(rootBg).toBe(await want('--origam-color__action--primary---bg'))
    expect(await bg('[data-cy="origam-calendar-toolbar"]')).toBe(await want('--origam-color__feedback--success---bg'))
})
