import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

import { expect, test } from '@playwright/test'

/**
 * #1972 — mirror of #1965: a LIGHT sub-tree in a dark page switches colours only;
 * size/shape tokens set by the theme on the root must survive.
 *
 * The light block `:root, [data-theme="light"], [data-mode="light"]` redeclared every
 * token, sizes included, on the sub-tree element — resetting what the theme set on the
 * root. Real browser (jsdom never resolves `var()`, root CLAUDE.md #398), page on disk.
 */

const __dirname = dirname(fileURLToPath(import.meta.url))
const MAIN_CSS = resolve(__dirname, '..', '..', 'ds/src/assets/css/main.css')

const SIZE_TOKENS = { '--origam-btn---padding-lg': '26px', '--origam-chip---height-sm': '28px' }
const COLOR_TOKEN = '--origam-color__text---primary'
const DERIVED_COLOR_TOKEN = '--origam-title---color'

const DIR = mkdtempSync(join(tmpdir(), 'origam-1972-'))
let n = 0

async function read (browser: import('@playwright/test').Browser, rootAttrs: string, subAttrs: string, opts: { sizeInline?: boolean, extraCss?: string, tokens?: string[], colorScheme?: 'light' | 'dark' } = {}) {
    const { sizeInline = true, extraCss = '', tokens = [], colorScheme = 'light' } = opts
    const rootStyle = sizeInline ? Object.entries(SIZE_TOKENS).map(([k, v]) => `${k}: ${v}`).join(';') : ''
    const file = join(DIR, `${n++}.html`)
    writeFileSync(
        file,
        `<!doctype html><html ${rootAttrs} style="${rootStyle}"><head><meta charset="utf-8">`
        + `<style>${readFileSync(MAIN_CSS, 'utf8')}</style><style>${extraCss}</style></head>`
        + `<body><div id="sub" ${subAttrs}></div></body></html>`
    )
    const context = await browser.newContext({ colorScheme })
    const page = await context.newPage()
    await page.goto(pathToFileURL(file).href)
    const out = await page.evaluate((names) => {
        const cs = getComputedStyle(document.getElementById('sub')!)
        return Object.fromEntries(names.map((n) => [n, cs.getPropertyValue(n).trim()]))
    }, [...Object.keys(SIZE_TOKENS), COLOR_TOKEN, DERIVED_COLOR_TOKEN, ...tokens])
    await context.close()

    return out
}

const SUBS = {
    'data-mode': 'data-mode="light"',
    'data-theme': 'data-theme="light"'
}

test.describe('#1972 — light sub-tree keeps the theme size tokens', () => {
    for (const [label, sub] of Object.entries(SUBS)) {
        test(`POSITIVE — dark page, ${label} light sub-tree keeps the size tokens`, async ({ browser }) => {
            const out = await read(browser, 'data-mode="dark"', sub)

            for (const [token, value] of Object.entries(SIZE_TOKENS)) {
                expect(out[token], token).toBe(value)
            }
        })
    }

    test('POSITIVE — prefers-color-scheme dark page, light sub-tree keeps the size tokens', async ({ browser }) => {
        const out = await read(browser, '', 'data-mode="light"', { colorScheme: 'dark' })

        for (const [token, value] of Object.entries(SIZE_TOKENS)) {
            expect(out[token], token).toBe(value)
        }
    })

    test('POSITIVE — size tokens set by a root RULE (not inline) survive in a light sub-tree', async ({ browser }) => {
        const css = `:root { ${Object.entries(SIZE_TOKENS).map(([k, v]) => `${k}: ${v}`).join(';')} }`
        const out = await read(browser, 'data-mode="dark"', 'data-mode="light"', { sizeInline: false, extraCss: css })

        for (const [token, value] of Object.entries(SIZE_TOKENS)) {
            expect(out[token], token).toBe(value)
        }
    })

    test('POSITIVE — a light PAGE (root) still declares every token', async ({ browser }) => {
        const out = await read(browser, 'data-mode="light"', 'data-mode="light"', { sizeInline: false, tokens: ['--origam-btn---padding-md'] })

        expect(out['--origam-btn---padding-md']).not.toBe('')
        expect(out[COLOR_TOKEN]).not.toBe('')
    })

    for (const [label, sub] of Object.entries(SUBS)) {
        test(`NEGATIVE CONTROL — ${label}: colour tokens (source and derived) still switch to light in a dark page`, async ({ browser }) => {
            const dark = await read(browser, 'data-mode="dark"', 'data-mode="dark"')
            const light = await read(browser, 'data-mode="dark"', sub)

            expect(light[COLOR_TOKEN]).not.toBe(dark[COLOR_TOKEN])
            expect(light[DERIVED_COLOR_TOKEN]).not.toBe(dark[DERIVED_COLOR_TOKEN])
        })
    }

    test('POSITIVE — a DERIVED component colour follows a runtime per-mode brand block in the light sub-tree', async ({ browser }) => {
        const derived = '--origam-btn--danger---background-color'
        const css = '[data-theme="brand"][data-mode="light"] { --origam-color__feedback--danger---bg: #123456 }'
        const sub = await read(browser, 'data-mode="dark"', 'data-theme="brand" data-mode="light"', { extraCss: css, tokens: [derived] })
        const base = await read(browser, 'data-mode="dark"', 'data-theme="brand" data-mode="dark"', { extraCss: css, tokens: [derived] })

        expect(sub[derived]).toBe('#123456')
        expect(base[derived]).not.toBe('#123456')
    })
})
