import { expect, test, type Locator, type Page } from '@playwright/test'
import { openBench, setProps } from './_support/bench'
import { h, n } from './_support/data-layout-scene'
import { measure, setMode, type TMode } from './_support/contrast'

/**
 * #1656 — `headerBgColor` sets the header surface of OrigamCode and OrigamTable.
 * Verdicts navigateur (jsdom ne résout pas `var()`, CLAUDE.md #398). Unset must keep the
 * component token painting: the default equals the pre-change `surface---overlay`.
 */
const scene = (name: string, props: Record<string, unknown>) => name === 'OrigamTable'
    ? n('OrigamTable', props, [h('thead', {}, [h('tr', {}, [h('th', {}, 'Name')])]), h('tbody', {}, [h('tr', {}, [h('td', {}, 'Ada')])])], { id: 'hb' })
    : n('OrigamCode', { code: 'const a = 1', lang: 'ts', filename: 'a.ts', ...props }, undefined, { id: 'hb' })

const TARGETS = [
    { name: 'OrigamCode', header: '.origam-code__header' },
    { name: 'OrigamTable', header: '.origam-table th' }
]

const resolve = (page: Page, decl: string) => measure<string>(page, `() => { const d = document.createElement('div'); d.style.backgroundColor = '${decl}'; document.body.append(d); const c = getComputedStyle(d).backgroundColor; d.remove(); return c }`)
const bg = (el: Locator) => el.evaluate(e => getComputedStyle(e).backgroundColor)

for (const t of TARGETS) {
    test.describe(`${t.name} headerBgColor (#1656)`, () => {
        test.setTimeout(45000)

        const mount = async (page: Page, props: Record<string, unknown> = {}) => {
            await openBench(page, scene(t.name, props))
            const el = page.locator(t.header).first()
            await expect(el).toBeVisible({ timeout: 12000 })
            return el
        }

        for (const mode of ['light', 'dark'] as TMode[]) {
            test(`unset keeps the token default (${mode})`, async ({ page }) => {
                const el = await mount(page)
                await setMode(page, mode)
                expect(await bg(el)).toBe(await resolve(page, 'var(--origam-color__surface---overlay)'))
            })
        }

        test('tokenised value paints the intent background', async ({ page }) => {
            const el = await mount(page, { headerBgColor: 'primary' })
            const want = await resolve(page, 'var(--origam-color__action--primary---bg)')
            expect(await bg(el)).toBe(want)
            expect(want).not.toBe(await resolve(page, 'var(--origam-color__surface---overlay)'))
        })

        test('custom value paints verbatim, and setProps repaints without remount', async ({ page }) => {
            const el = await mount(page, { headerBgColor: '#ff0080' })
            expect(await bg(el)).toBe('rgb(255, 0, 128)')
            await setProps(page, 'hb', { headerBgColor: 'var(--origam-color__surface---default)' })
            const want = await resolve(page, 'var(--origam-color__surface---default)')
            await expect.poll(() => bg(el)).toBe(want)
            await setProps(page, 'hb', { headerBgColor: undefined })
            const dflt = await resolve(page, 'var(--origam-color__surface---overlay)')
            await expect.poll(() => bg(el)).toBe(dflt)
        })
    })
}
