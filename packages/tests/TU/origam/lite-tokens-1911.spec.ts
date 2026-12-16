// @vitest-environment node
/*********************************************************
 * #1911 — en `lite`, la feuille d'entrée ne porte plus les jetons de tous
 * les composants
 *
 * Fixture : TU/fixtures/lite-entry (celle de #1384 : Title, Blockquote, Btn,
 * Img). Le build Vite passe par le plugin que le module Nuxt branche en
 * `lite` ; le CSS livré = primitive + baseline + CSS du build. Mesure en
 * gzip -9. Référence `develop` (primitive + light + dark entiers + CSS du
 * build) mesurée à 92,0 Kio gzip, contre 12,6 Kio en lite (2026-12-16). Ne pas relever le plafond sans décision
 * du propriétaire.
 ********************************************************/
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'
import { beforeAll, describe, expect, it } from 'vitest'
import { build } from 'vite'
import type { Rolldown } from 'vite'

import { createLiteTokenIndex, liteTokensVitePlugin, parseTokenSheet, tokenHead } from '../../../ds/src/nuxt/lite-tokens'

const HERE = dirname(fileURLToPath(import.meta.url))
const FIXTURE = resolve(HERE, '../fixtures/lite-entry')
const DS = resolve(HERE, '../../../ds/src')
const TOKENS = resolve(DS, 'assets/css/tokens')
const COMPONENTS = resolve(DS, 'components')
const KIB = 1024
const BUDGET_TOKENS_CSS_GZ = 16 * KIB

const read = (name: string) => readFileSync(resolve(TOKENS, `${name}.css`), 'utf8')
const gz = (css: string) => gzipSync(css, {level: 9}).length
const text = (source: string | Uint8Array) => typeof source === 'string' ? source : Buffer.from(source).toString('utf8')
const index = createLiteTokenIndex(TOKENS, COMPONENTS)

describe('découpage des feuilles de jetons (#1911)', () => {
    it('baseline + blocs par composant recomposent toutes les déclarations de light et dark', () => {
        const all = ['light', 'dark'].flatMap((s) => parseTokenSheet(read(s)).flatMap((r) => r.decls.map(([n]) => n)))
        const names = (css: string) => parseTokenSheet(css).flatMap((r) => r.decls.map(([n]) => n))
        const baselineHeads = new Set(names(index.baseline).map(tokenHead))
        const componentHeads = [...new Set(all.map(tokenHead))].filter((h) => !baselineHeads.has(h))
        const split = names(index.baseline).length + componentHeads.reduce((n, h) => n + names(index.css(h)).length, 0)
        expect(all.length).toBeGreaterThan(5000)
        expect(split).toBe(all.length)
    })

    it('la baseline garde les sélecteurs (#807, #871, #1102) et aucun jeton de composant', () => {
        expect(index.baseline).toContain(':root,\n[data-theme="light"],\n[data-mode="light"]{')
        expect(index.baseline).toContain('[data-mode="dark"]:not([data-theme="light"]){')
        expect(index.baseline).toContain('@media (prefers-color-scheme: dark){:root:not([data-theme]):not([data-mode]){')
        expect(index.baseline).toContain('--origam-color__surface---default:')
        expect(index.baseline).not.toMatch(/--origam-(btn|calendar|data-table|chart)---/)
    })

    it('un bloc de composant porte les trois sélecteurs de mode', () => {
        const btn = index.css('btn')
        expect(btn).toContain('[data-mode="light"]{--origam-btn---')
        expect(btn).toContain('[data-mode="dark"]:not([data-theme="light"]){--origam-btn---')
        expect(btn).toContain(':root:not([data-theme]):not([data-mode]){--origam-btn---')
    })

    it('chaque SFC reçoit un ensemble fermé : tout jeton de composant lu par ses blocs y est', () => {
        const baselineNames = new Set(parseTokenSheet(index.baseline).flatMap((r) => r.decls.map(([n]) => n)))
        const files = readdirSync(COMPONENTS, {recursive: true, encoding: 'utf8'}).filter((f) => /Origam\w+\.vue$/.test(f))
        expect(files.length).toBeGreaterThan(150)
        for (const file of files) {
            const heads = new Set(index.headsFor(resolve(COMPONENTS, file)))
            for (const head of heads) {
                for (const [ref] of index.css(head).matchAll(/var\((--origam-[\w-]+)/g)) {
                    if (!baselineNames.has(ref) && !index.css(tokenHead(ref)).includes(`${ref}:`)) continue
                    expect(baselineNames.has(ref) || heads.has(tokenHead(ref)), `${file} -> ${head} -> ${ref}`).toBe(true)
                }
            }
        }
        expect(index.headsFor(resolve(COMPONENTS, 'Btn/OrigamBtnGroup.vue'))).toContain('btn-group')
    })
})

describe('build lite de la fixture (#1911)', () => {
    let css = ''

    beforeAll(async () => {
        const result = await build({
            configFile: resolve(FIXTURE, 'vite.config.ts'),
            logLevel: 'silent',
            plugins: [liteTokensVitePlugin(index, COMPONENTS)],
            build: {write: false}
        }) as Rolldown.RolldownOutput
        css = result.output.filter((o) => o.fileName.endsWith('.css')).map((o) => o.type === 'chunk' ? o.code : text(o.source)).join('\n')
    }, 120_000)

    it('les jetons des composants importés sont livrés, pas les autres', () => {
        for (const present of ['--origam-title---', '--origam-blockquote---', '--origam-btn---', '--origam-img---']) {
            expect(css, present).toContain(present)
        }
        for (const absent of ['--origam-calendar', '--origam-data-table', '--origam-chart', '--origam-color-picker']) {
            expect(css, absent).not.toContain(absent)
        }
    })

    it(`jetons livrés (primitive + baseline + build) <= ${BUDGET_TOKENS_CSS_GZ / KIB} Kio gzip`, () => {
        const total = gz(read('primitive') + index.baseline + css)
        const develop = gz(read('primitive') + read('light') + read('dark') + css)
        expect(total, `lite gz = ${(total / KIB).toFixed(1)} Kio, develop gz = ${(develop / KIB).toFixed(1)} Kio`).toBeLessThanOrEqual(BUDGET_TOKENS_CSS_GZ)
    })
})
