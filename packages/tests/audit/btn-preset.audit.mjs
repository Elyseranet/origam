#!/usr/bin/env node
/**
 * btn-preset.audit.mjs — la mesure d'acceptation de #1027 (ADR-005) : le
 * `variant` d'OrigamBtn / OrigamBtnGroup est un preset de props, et la
 * conversion ne change aucun rendu.
 *
 * Releve les longhands de `BTN_PROBE_PROPERTIES` sur chaque `.origam-btn` et
 * `.origam-btn-group` de `btn-preset/main.ts`, au repos, survole et au focus
 * clavier, sous les 8 identites x 2 modes et sous `createOrigam()` sans theme.
 * Le verdict est le DIFF de deux executions (`--compare`), jamais le releve.
 *
 * Usage:
 *   npm run audit:btn-preset -w @origam/tests -- --json /tmp/avant.json
 *   npm run audit:btn-preset -w @origam/tests -- --compare /tmp/avant.json /tmp/apres.json
 */
import { createServer } from 'node:http'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
import { execFileSync } from 'node:child_process'

import { chromium } from '@playwright/test'

import { PROBE_IDENTITIES, PROBE_MODES } from './dark-contrast/probe-matrix.const.ts'
import { BTN_PROBE_PROPERTIES, BTN_PROBE_PSEUDOS } from './btn-preset/probe-cases.const.ts'

const HERE = dirname(fileURLToPath(import.meta.url))
const APP = join(HERE, 'btn-preset')
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' }

const compareFlag = process.argv.indexOf('--compare')
if (compareFlag >= 0) {
    const [before, after] = [1, 2].map((offset) => JSON.parse(readFileSync(process.argv[compareFlag + offset], 'utf8')))
    const groups = new Map()
    let bare = 0
    let intended = 0

    for (const key of new Set([...Object.keys(before), ...Object.keys(after)])) {
        if (before[key] === after[key]) continue
        const [identity, mode, pseudo, probeCase, surface, property] = key.split('|')
        const expected = probeCase.includes('/x-')
        if (expected) intended++
        else bare++
        const label = `${expected ? 'ATTENDU' : 'ECART'} ${probeCase} [${surface}] ${pseudo} ${property}`
        const group = groups.get(label) ?? { count: 0, sample: `${identity}/${mode} : ${before[key] ?? '(absent)'} -> ${after[key] ?? '(absent)'}` }
        group.count++
        groups.set(label, group)
    }

    const verbose = process.argv.includes('--all')
    for (const [label, { count, sample }] of groups) {
        if (verbose || label.startsWith('ECART')) console.log(`${label} x${count}\n    ${sample}`)
    }
    console.log(`\nvaleurs comparees : ${Object.keys(before).length} avant / ${Object.keys(after).length} apres`)
    console.log(`ecarts sans prop concurrente (doit valoir 0) : ${bare}`)
    console.log(`ecarts avec une prop concurrente (attendus)  : ${intended}`)
    process.exit(bare === 0 ? 0 : 1)
}

/*********************************************************
 * readInPage
 *
 * @description
 * Relit les axes dans le MEME `evaluate` que les styles : une sonde
 * contaminee rend des nombres bien formes qui repondent a autre chose.
 ********************************************************/
function readInPage ({ identity, mode, properties }) {
    const root = document.documentElement
    const theme = root.getAttribute('data-theme')
    const expectedTheme = ['native', 'sans-theme'].includes(identity) ? null : identity
    if (theme !== expectedTheme || root.getAttribute('data-mode') !== mode) throw new Error(`contamine : ${theme}/${root.getAttribute('data-mode')}`)

    const out = {}
    for (const host of document.querySelectorAll('[data-probe-case]')) {
        host.querySelectorAll('.origam-btn, .origam-btn-group, .origam-btn .origam-progress').forEach((el, index) => {
            const style = getComputedStyle(el)
            const surface = `${['origam-btn', 'origam-btn-group', 'origam-progress'].find((name) => el.classList.contains(name)).slice(7)}${index}`
            for (const property of properties) out[`${host.dataset.probeCase}|${surface}|${property}`] = style.getPropertyValue(property)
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
    for (const identity of [...PROBE_IDENTITIES, 'sans-theme']) {
        for (const mode of PROBE_MODES) {
            const page = await browser.newPage()
            page.on('pageerror', (error) => silent.add(`erreur de page : ${error.message}`))
            page.on('console', (message) => { if (message.type() === 'error') silent.add(`console : ${message.text()}`) })
            await page.addInitScript((cfg) => { window.__ORIGAM_BTN_PROBE__ = cfg }, { identity, mode })
            await page.goto(`http://127.0.0.1:${server.address().port}/`)
            await page.waitForFunction(() => window.__ORIGAM_BTN_PROBE_READY__ === true)
            await page.addStyleTag({ content: '*, *::before, *::after { transition: none !important; animation: none !important; }' })
            await page.waitForTimeout(400)
            await page.evaluate(() => document.querySelector('[data-probe-case="composant/chart-retour"] rect.origam-chart__bar')?.dispatchEvent(new MouseEvent('click', { bubbles: true })))
            await page.waitForTimeout(200)
            for (const name of await page.evaluate(() => [...document.querySelectorAll('[data-probe-case]')].filter((host) => !host.querySelector('.origam-btn')).map((host) => host.dataset.probeCase))) silent.add(`aucun bouton rendu : ${name}`)

            const cdp = await page.context().newCDPSession(page)
            await cdp.send('DOM.enable')
            await cdp.send('CSS.enable')
            const { root } = await cdp.send('DOM.getDocument', { depth: 0 })
            const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '.origam-btn' })

            for (const [pseudo, forcedPseudoClasses] of Object.entries(BTN_PROBE_PSEUDOS)) {
                for (const nodeId of nodeIds) await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses })
                await page.evaluate((isHover) => {
                    for (const el of document.querySelectorAll('.origam-btn')) el.dispatchEvent(new MouseEvent(isHover ? 'mouseenter' : 'mouseleave'))
                }, pseudo === 'hover')
                await page.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok))))
                const read = await page.evaluate(readInPage, { identity, mode, properties: BTN_PROBE_PROPERTIES })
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
 * Une sonde aveugle rend « aucun ecart » par construction : l'identite, le
 * survol et le focus doivent chacun changer une valeur connue.
 ********************************************************/
const distinct = (pick) => new Set(Object.entries(values).filter(([key]) => pick(key)).map(([, value]) => value)).size
const identities = distinct((key) => key.endsWith('|bouton/elevated/nu/repos|btn0|background-color'))
const hovers = distinct((key) => key.startsWith('native|light|') && key.endsWith('|bouton/plain/nu/repos|btn0|opacity'))

for (const line of silent) console.log(line)
console.log(`valeurs relevees : ${Object.keys(values).length}`)
console.log(`actuation — fonds distincts selon l'identite : ${identities}, opacites distinctes de plain selon l'etat : ${hovers}`)

const outFlag = process.argv.indexOf('--json')
if (outFlag >= 0) writeFileSync(process.argv[outFlag + 1], JSON.stringify(values))
if (identities < 2 || hovers < 2) {
    console.error('ECHEC ACTUATION')
    process.exit(1)
}
