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

import { createLiteTokenIndex, createLiteTokenState, liteTokensVitePlugin, parseTokenSheet, tokenHead } from '../../../ds/src/nuxt/lite-tokens'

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
const state = createLiteTokenState(TOKENS, COMPONENTS)
const index = state.index
const stripComments = (code: string) => code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`])\/\/.*$/gm, '$1')

describe('découpage des feuilles de jetons (#1911)', () => {
    it('baseline + blocs par composant recomposent toutes les déclarations de light et dark', () => {
        const all = ['light', 'dark'].flatMap((s) => parseTokenSheet(read(s)).flatMap((r) => r.decls.map(([n]) => n)))
        const names = (css: string) => parseTokenSheet(css).flatMap((r) => r.decls.map(([n]) => n))
        const baselineHeads = new Set(names(index.baseline).map(tokenHead))
        const componentHeads = [...new Set(all.map(tokenHead))].filter((h) => !baselineHeads.has(h))
        const split = names(index.baseline).length + componentHeads.reduce((n, h) => n + names(index.css(h)).length, 0)
        expect(all.length).toBeGreaterThan(3000) // 5000 avant #1965 : dark.css ne redéclare plus les jetons indépendants du mode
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

    it('un jeton de composant nommé dans un module TS du DS suit le SFC qui importe ce module (Masonry -> grid.const)', () => {
        expect(index.headsFor(resolve(COMPONENTS, 'Masonry/OrigamMasonry.vue'))).toContain('grid')
        const named = new Map<string, Set<string>>()
        for (const layer of ['consts', 'composables', 'utils']) {
            for (const rel of readdirSync(resolve(DS, layer), {recursive: true, encoding: 'utf8'})) {
                if (!rel.endsWith('.ts') || rel.endsWith('.d.ts')) continue
                const file = resolve(DS, layer, rel)
                const heads = [...stripComments(readFileSync(file, 'utf8')).matchAll(/--origam-[\w-]+/g)].map(([n]) => tokenHead(n)).filter((h) => index.css(h))
                if (heads.length) named.set(file, new Set(heads))
            }
        }
        expect(named.size).toBeGreaterThan(0)
        let checked = 0
        for (const rel of readdirSync(COMPONENTS, {recursive: true, encoding: 'utf8'}).filter((f) => /Origam\w+\.vue$/.test(f))) {
            const sfc = resolve(COMPONENTS, rel)
            const heads = new Set(index.headsFor(sfc))
            for (const [, spec] of readFileSync(sfc, 'utf8').matchAll(/from\s+['"](\.{1,2}\/[^'"]+)['"]/g)) {
                const target = named.get(resolve(dirname(sfc), `${spec}.ts`))
                for (const head of target ?? []) {
                    checked++
                    expect(heads.has(head), `${rel} importe ${spec} qui nomme ${head}`).toBe(true)
                }
            }
        }
        expect(checked).toBeGreaterThan(0)
    })

    it('un composant à préréglages ne tire pas les jetons des autres (#2081)', () => {
        expect(index.headsFor(resolve(COMPONENTS, 'Btn/OrigamBtn.vue'))).toEqual(['btn', 'btn-group'])
        expect(index.headsFor(resolve(COMPONENTS, 'Chip/OrigamChip.vue'))).not.toContain('kbd')
        expect(index.headsFor(resolve(COMPONENTS, 'Field/OrigamField.vue'))).not.toContain('blockquote')
    })

    it('les jetons que lit la feuille utilitaire restent dans la baseline (.origam--skeleton)', () => {
        const baselineNames = new Set(parseTokenSheet(index.baseline).flatMap((r) => r.decls.map(([n]) => n)))
        const declared = new Set(['light', 'dark'].flatMap((s) => parseTokenSheet(read(s)).flatMap((r) => r.decls.map(([n]) => n))))
        const read_ = [...new Set([...read('origam-utilities').replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/var\((--origam-[\w-]+)/g)].map((m) => m[1]))].filter((n) => declared.has(n))
        expect(read_.some((n) => n.startsWith('--origam-skeleton---'))).toBe(true)
        for (const name of read_) expect(baselineNames.has(name), name).toBe(true)
    })

    it('le module virtuel ignore la requête que Vite ajoute (?direct, ?inline&used)', () => {
        const plugin = liteTokensVitePlugin(state, COMPONENTS)
        const load = plugin.load as (id: string) => string | undefined
        expect(index.css('btn').length).toBeGreaterThan(0)
        for (const query of ['', '?direct', '?inline&used']) {
            expect(load(`\0virtual:origam-tokens/btn.css${query}`), query).toBe(index.css('btn'))
        }
    })
})

describe('lite: { includeTokens } (#1911, décision propriétaire)', () => {
    const baselineHeads = (css: string) => new Set(parseTokenSheet(css).flatMap((r) => r.decls.map(([n]) => tokenHead(n))))

    it('une famille listée passe dans la baseline et quitte son bloc', () => {
        const withCard = createLiteTokenIndex(TOKENS, COMPONENTS, ['card'])
        expect(baselineHeads(index.baseline).has('card')).toBe(false)
        expect(baselineHeads(withCard.baseline).has('card')).toBe(true)
        expect(withCard.css('card')).toBe('')
        expect(withCard.headsFor(resolve(COMPONENTS, 'Card/OrigamCard.vue'))).not.toContain('card')
    })

    it('une famille inconnue fait échouer, en listant les noms valides', () => {
        expect(() => createLiteTokenIndex(TOKENS, COMPONENTS, ['crad'])).toThrow(/unknown token family "crad"\. Valid names: .*\bcard\b/)
    })

    it('lite: true est inchangé (aucune famille ajoutée)', () => {
        expect(createLiteTokenIndex(TOKENS, COMPONENTS, []).baseline).toBe(index.baseline)
        expect(createLiteTokenIndex(TOKENS, COMPONENTS).baseline).toBe(index.baseline)
    })
})

describe('build lite de la fixture (#1911)', () => {
    let css = ''

    beforeAll(async () => {
        const result = await build({
            configFile: resolve(FIXTURE, 'vite.config.ts'),
            logLevel: 'silent',
            plugins: [liteTokensVitePlugin(state, COMPONENTS)],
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
