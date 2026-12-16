import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

import { expect, test } from '@playwright/test'

/**
 * #1965 — a dark SUB-TREE switches colours only; size/shape tokens set by the
 * theme on the root must survive.
 *
 * The dark sheet used to redeclare ~2 540 declarations whose value is the same
 * in light and dark (btn padding, chip height...). Redeclared on the sub-tree
 * element, they reset whatever the theme had set on the root. Real browser
 * (jsdom never resolves `var()`, root CLAUDE.md #398), page written to disk
 * with attributes already on the elements.
 */

const __dirname = dirname(fileURLToPath(import.meta.url))
const MAIN_CSS = resolve(__dirname, '..', '..', 'ds/src/assets/css/main.css')

const SIZE_TOKENS = { '--origam-btn---padding-lg': '26px', '--origam-chip---height-sm': '28px' }
const COLOR_TOKEN = '--origam-color__text---primary'
const DERIVED_COLOR_TOKEN = '--origam-title---color'

const DIR = mkdtempSync(join(tmpdir(), 'origam-1965-'))

async function read (browser: import('@playwright/test').Browser, rootMode: string, subMode: string, opts: { sizeInline?: boolean, extraCss?: string, subAttrs?: string, tokens?: string[] } = {}) {
    const { sizeInline = true, extraCss = '', subAttrs = '', tokens = [] } = opts
    const rootStyle = sizeInline ? Object.entries(SIZE_TOKENS).map(([k, v]) => `${k}: ${v}`).join(';') : ''
    const file = join(DIR, `${rootMode}_${subMode}_${sizeInline}_${subAttrs.replace(/\W+/g, '')}_${extraCss.length}.html`)
    writeFileSync(
        file,
        `<!doctype html><html data-mode="${rootMode}" style="${rootStyle}"><head><meta charset="utf-8">`
        + `<style>${readFileSync(MAIN_CSS, 'utf8')}</style><style>${extraCss}</style></head>`
        + `<body><div id="sub" ${subAttrs} data-mode="${subMode}"></div></body></html>`
    )
    const context = await browser.newContext({ colorScheme: 'light' })
    const page = await context.newPage()
    await page.goto(pathToFileURL(file).href)
    const out = await page.evaluate((names) => {
        const cs = getComputedStyle(document.getElementById('sub')!)
        return Object.fromEntries(names.map((n) => [n, cs.getPropertyValue(n).trim()]))
    }, [...Object.keys(SIZE_TOKENS), COLOR_TOKEN, DERIVED_COLOR_TOKEN, ...tokens])
    await context.close()

    return out
}

test.describe('#1965 — dark sub-tree keeps the theme size tokens', () => {
    test('POSITIVE — size tokens set on the root are still read inside a dark sub-tree', async ({ browser }) => {
        const sub = await read(browser, 'light', 'dark')

        for (const [token, value] of Object.entries(SIZE_TOKENS)) {
            expect(sub[token], token).toBe(value)
        }
    })

    test('NEGATIVE CONTROL — colour tokens (source and derived) still switch in the dark sub-tree', async ({ browser }) => {
        const light = await read(browser, 'light', 'light')
        const dark = await read(browser, 'light', 'dark')

        expect(dark[COLOR_TOKEN]).not.toBe(light[COLOR_TOKEN])
        expect(dark[DERIVED_COLOR_TOKEN]).not.toBe(light[DERIVED_COLOR_TOKEN])
    })

    test('POSITIVE — a dark PAGE reads the theme size tokens from a root RULE, not an inline style', async ({ browser }) => {
        // inline on <html> would beat any sheet rule and prove nothing: set them in a `:root` rule
        // that comes AFTER the sheets, like a runtime theme block.
        const css = `:root { ${Object.entries(SIZE_TOKENS).map(([k, v]) => `${k}: ${v}`).join(';')} }`
        const dark = await read(browser, 'dark', 'dark', { sizeInline: false, extraCss: css })

        // the dark block matches <html> AND the sub-tree: it must not reset them on either
        for (const [token, value] of Object.entries(SIZE_TOKENS)) {
            expect(dark[token], token).toBe(value)
        }
    })

    test('POSITIVE — a DERIVED component colour follows a runtime per-mode brand block in the dark sub-tree', async ({ browser }) => {
        // themeSelector's sub-tree form for a named brand: `[data-theme=X][data-mode=dark]`.
        // The semantic source is identical in light.css and dark.css, so only the closure over
        // `--origam-color*` keeps the derived token re-resolving here (#871).
        const derived = '--origam-btn--danger---background-color'
        const css = '[data-theme="brand"][data-mode="dark"] { --origam-color__feedback--danger---bg: #123456 }'
        const sub = await read(browser, 'light', 'dark', { extraCss: css, subAttrs: 'data-theme="brand"', tokens: [derived] })
        const base = await read(browser, 'light', 'light', { extraCss: css, subAttrs: 'data-theme="brand"', tokens: [derived] })

        expect(sub[derived]).toBe('#123456')
        expect(base[derived]).not.toBe('#123456')
    })
})
