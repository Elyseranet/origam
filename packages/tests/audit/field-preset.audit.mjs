#!/usr/bin/env node
/**
 * field-preset.audit.mjs — la mesure d'acceptation de #1011 etape 5 (ADR-005,
 * famille C) : le fond, l'ombre et le rayon d'un `variant` d'OrigamField sont
 * un preset de props, et la conversion ne change aucun rendu.
 *
 * Releve `FIELD_PROBE_PROPERTIES` sur la racine et les enfants BEM de chaque
 * champ de `field-preset/main.ts`. Le verdict est le DIFF de deux executions.
 *
 * Usage:
 *   npm run audit:field-preset -w @origam/tests -- --json /tmp/avant.json
 *   npm run audit:field-preset -w @origam/tests -- --compare /tmp/avant.json /tmp/apres.json
 */
import { createServer } from 'node:http'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
import { execFileSync } from 'node:child_process'

import { chromium } from '@playwright/test'

import { PROBE_IDENTITIES, PROBE_MODES } from './dark-contrast/probe-matrix.const.ts'
import { FIELD_PROBE_PROPERTIES, FIELD_PROBE_PSEUDOS } from './field-preset/probe-cases.const.ts'

const HERE = dirname(fileURLToPath(import.meta.url))
const APP = join(HERE, 'field-preset')
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' }
const FIELD_PROBE_IDENTITIES = [...PROBE_IDENTITIES, 'enso', 'origam', 'sans-theme']
const SEPARATOR = '¦'

const compareFlag = process.argv.indexOf('--compare')
if (compareFlag >= 0) {
    const [before, after] = [1, 2].map((offset) => JSON.parse(readFileSync(process.argv[compareFlag + offset], 'utf8')))
    const groups = new Map()
    let bare = 0
    let intended = 0

    for (const key of new Set([...Object.keys(before), ...Object.keys(after)])) {
        if (before[key] === after[key]) continue
        const [identity, mode, pseudo, probeCase, surface] = key.split('|')
        const was = before[key]?.split(SEPARATOR) ?? []
        const now = after[key]?.split(SEPARATOR) ?? []

        FIELD_PROBE_PROPERTIES.forEach((property, index) => {
            if (was[index] === now[index]) return
            const expected = probeCase.includes('/x-')
            if (expected) intended++
            else bare++
            const label = `${expected ? 'ATTENDU' : 'ECART'} ${probeCase} [${surface.replace(/\d+$/, '')}] ${property}`
            const group = groups.get(label) ?? { count: 0, sample: `${identity}/${mode}/${pseudo} : ${was[index] ?? '(absent)'} -> ${now[index] ?? '(absent)'}` }
            group.count++
            groups.set(label, group)
        })
    }

    const verbose = process.argv.includes('--all')
    for (const [label, { count, sample }] of groups) {
        if (verbose || label.startsWith('ECART')) console.log(`${label} x${count}\n    ${sample}`)
    }
    console.log(`\nvaleurs comparees : ${Object.keys(before).length * FIELD_PROBE_PROPERTIES.length} avant / ${Object.keys(after).length * FIELD_PROBE_PROPERTIES.length} apres`)
    console.log(`ecarts sans prop concurrente (doit valoir 0) : ${bare}`)
    console.log(`ecarts avec une prop concurrente (attendus)  : ${intended}`)
    process.exit(bare === 0 ? 0 : 1)
}

/** Relit les axes dans le MEME `evaluate` que les styles : une sonde contaminee rend des nombres bien formes. */
function readInPage ({ identity, mode, properties, separator }) {
    const root = document.documentElement
    const expectedTheme = ['native', 'sans-theme'].includes(identity) ? null : identity
    if (root.getAttribute('data-theme') !== expectedTheme || root.getAttribute('data-mode') !== mode) throw new Error(`contamine : ${root.getAttribute('data-theme')}/${root.getAttribute('data-mode')}`)

    const out = {}
    for (const host of document.querySelectorAll('[data-probe-case]')) {
        host.querySelectorAll('.origam-field, .origam-field [class*="origam-field__"]').forEach((el, index) => {
            const name = [...el.classList].filter((c) => /^origam-field(__[a-z-]+)?$/.test(c)).pop()
            const style = getComputedStyle(el)
            out[`${host.dataset.probeCase}|${name}${index}`] = properties.map((property) => style.getPropertyValue(property)).join(separator)
        })
    }
    return out
}

const req = createRequire(import.meta.url)
const vite = join(dirname(createRequire(req.resolve('@vitejs/plugin-vue/package.json')).resolve('vite/package.json')), 'bin', 'vite.js')
execFileSync(process.execPath, [vite, 'build', '--config', join(APP, 'vite.config.mjs')], { stdio: ['ignore', 'ignore', 'inherit'] })

const server = createServer((request, response) => {
    const wanted = join(APP, 'dist', decodeURIComponent(new URL(request.url, 'http://x').pathname))
    const file = existsSync(wanted) && extname(wanted) ? wanted : join(APP, 'dist', 'index.html')
    response.writeHead(200, { 'content-type': MIME[extname(file)] ?? 'application/octet-stream' })
    response.end(readFileSync(file))
})
await new Promise((ok) => server.listen(0, '127.0.0.1', ok))

const browser = await chromium.launch()
const values = {}
const silent = new Set()

try {
    for (const identity of FIELD_PROBE_IDENTITIES) {
        for (const mode of PROBE_MODES) {
            const page = await browser.newPage()
            page.on('pageerror', (error) => silent.add(`erreur de page : ${error.message}`))
            page.on('console', (message) => { if (message.type() === 'error') silent.add(`console : ${message.text()}`) })
            await page.addInitScript((cfg) => { window.__ORIGAM_FIELD_PROBE__ = cfg }, { identity, mode })
            await page.goto(`http://127.0.0.1:${server.address().port}/`)
            await page.waitForFunction(() => window.__ORIGAM_FIELD_PROBE_READY__ === true)
            await page.addStyleTag({ content: '*, *::before, *::after { transition: none !important; animation: none !important; }' })
            await page.waitForTimeout(800)
            for (const name of await page.evaluate(() => [...document.querySelectorAll('[data-probe-case]')].filter((host) => !host.querySelector('.origam-field')).map((host) => host.dataset.probeCase))) silent.add(`aucun champ rendu : ${name}`)

            const cdp = await page.context().newCDPSession(page)
            await cdp.send('DOM.enable')
            await cdp.send('CSS.enable')
            const { root } = await cdp.send('DOM.getDocument', { depth: 0 })
            const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '[data-probe-case*="/nu/"] .origam-field' })

            for (const [pseudo, forcedPseudoClasses] of Object.entries(FIELD_PROBE_PSEUDOS)) {
                await Promise.all(nodeIds.map((nodeId) => cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses })))
                await page.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok))))
                const read = await page.evaluate(readInPage, { identity, mode, properties: FIELD_PROBE_PROPERTIES, separator: SEPARATOR })
                for (const [key, value] of Object.entries(read)) values[`${identity}|${mode}|${pseudo}|${key}`] = value
            }
            await page.close()
        }
    }
} finally {
    await browser.close()
    server.close()
}

/*********************************************************
 * Controle d'actuation
 *
 * @description
 * Une sonde aveugle rend « aucun ecart » par construction : identite,
 * variant, survol, focus et erreur doivent chacun changer le releve.
 ********************************************************/
const distinct = (prefix, cases) => new Set(cases.map((name) => {
    return Object.entries(values).filter(([key]) => key.startsWith(prefix) && key.includes(`|${name}|`)).map(([, value]) => value).join()
})).size
const actuation = {
    identites: new Set(FIELD_PROBE_IDENTITIES.map((identity) => values[`${identity}|light|aucun|OrigamField/outlined/nu/repos|origam-field0`])).size,
    variants: distinct('native|light|aucun|', ['outlined', 'filled', 'solo', 'underlined', 'plain'].map((variant) => `OrigamField/${variant}/nu/repos`)),
    etats: distinct('native|light|aucun|', ['repos', 'focus', 'error', 'disabled'].map((state) => `OrigamField/filled/nu/${state}`)),
    survol: new Set(['aucun', 'hover'].map((pseudo) => Object.entries(values).filter(([key]) => key.startsWith(`native|light|${pseudo}|OrigamField/filled/nu/repos|`)).map(([, value]) => value).join())).size
}

for (const line of silent) console.log(line)
console.log(`valeurs relevees : ${Object.keys(values).length * FIELD_PROBE_PROPERTIES.length}`)
console.log(`actuation : ${JSON.stringify(actuation)}`)

const outFlag = process.argv.indexOf('--json')
if (outFlag >= 0) writeFileSync(process.argv[outFlag + 1], JSON.stringify(values))
if (actuation.identites < 2 || actuation.variants < 5 || actuation.etats < 4 || actuation.survol < 2) {
    console.error('ECHEC ACTUATION')
    process.exit(1)
}
