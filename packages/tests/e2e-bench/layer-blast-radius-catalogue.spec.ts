import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, test, type Page } from '@playwright/test'
import { benchUrl, instance, openBench } from './_support/bench'

/**
 * #391 / #514 — `@layer` BLAST RADIUS across the catalogue.
 *
 * Migrated from the sweep mode of `e2e/btn-cascade-layer-probe.spec.ts` (Histoire, #1727 L7a) and
 * REBUILT on the playground catalogue. The single-Btn cascade probe itself lives in
 * `btn-cascade-layer-probe.spec.ts` (lot L2); this file is the catalogue half.
 *
 * Histoire walked `histoire.json` (the story list of `packages/marketing/public/stories`, a
 * build artefact that is not in a checkout) and opened the first Variant of every `components-*`
 * story. This sweep mounts every entry of `catalog-index.json` (215 components) by URL, with no
 * prop — what a user gets dropping the component in the playground — so a component that is added
 * to the catalogue is swept without anyone remembering to list it.
 *
 * Props: each component is mounted with the tokenised props it declares (`color`, `bgColor`, `rounded`, `elevation`,
 * `border`), since only a tokenised value becomes a utility class. For each mount it snapshots the themed channels on every rendered element that carries a
 * `.origam--*` utility class — the only elements where the utility-vs-scoped fight can even
 * happen — layers the Vue-scoped rules into `@layer origam.components` (an unlayered rule beats
 * any layered one at ANY specificity: exactly the cascade `@layer` would give), and re-snapshots.
 * A flip is a pixel that would visibly move if the DS adopted `@layer`.
 *
 * Opt-in, like the Histoire sweep (it mounts ~215 pages, minutes not seconds), and it measures
 * rather than gates:
 *
 *   LAYER_PROBE_SWEEP=1 E2E_STATIC=1 npm exec -w @origam/tests -- playwright test \
 *     -c playwright.playground.config.ts --project=bench layer-blast-radius-catalogue
 *
 * A component that cannot mount alone (it injects from a parent, or needs a required prop) is
 * COUNTED and NAMED, never silently dropped — the bench reports `render_failed` /
 * `unknown_component` for it.
 */
const HERE = dirname(fileURLToPath(import.meta.url))
const CATALOG_DIR = join(HERE, '..', '..', 'playground', 'src', 'assets', 'catalog')

const CHANNELS = ['color', 'background-color', 'border-top-width', 'border-radius', 'box-shadow']

/**
 * Tokenised values: each becomes a `.origam--*` utility class (a custom value would be INLINE and never
 * fight a scoped rule). A component with none of these props still gets mounted and scanned.
 */
const TOKENISED: Record<string, string> = { color: 'primary', bgColor: 'primary', rounded: 'lg', elevation: 'md', border: 'thick' }

interface ICatalogEntry { name: string, props: { name: string }[] }

const catalogEntry = (name: string): ICatalogEntry => JSON.parse(readFileSync(join(CATALOG_DIR, `${name}.json`), 'utf8'))

const propsFor = (name: string): Record<string, string> => {
    const declared = new Set(catalogEntry(name).props.map((p) => p.name))

    return Object.fromEntries(Object.entries(TOKENISED).filter(([prop]) => declared.has(prop)))
}

/** Snapshots the themed channels on every utility-classed element, layers the scoped rules, re-snapshots. */
const layerFlips = (page: Page) => page.evaluate(({ channels }) => {
        const doc = document
        const win = window

        const targets = Array.from(doc.querySelectorAll('[class*="origam--"]'))
        if (!targets.length) return { utility: 0, flips: {} as Record<string, number> }

        const snap = () => targets.map((el) => channels.map((c) => win.getComputedStyle(el).getPropertyValue(c).trim()))
        const before = snap()

        const scoped: Array<string> = []
        const plain: Array<string> = []

        const split = (rules: CSSRuleList, s: Array<string>, p: Array<string>) => {
            for (const rule of Array.from(rules)) {
                if (rule instanceof win.CSSStyleRule) {
                    (rule.selectorText.includes('data-v-') ? s : p).push(rule.cssText)
                } else if (rule instanceof win.CSSMediaRule || rule instanceof win.CSSSupportsRule) {
                    const ss: Array<string> = []
                    const pp: Array<string> = []
                    split(rule.cssRules, ss, pp)
                    const cond = rule instanceof win.CSSMediaRule ? `@media ${rule.conditionText}` : `@supports ${rule.conditionText}`
                    if (ss.length) s.push(`${cond} { ${ss.join('\n')} }`)
                    if (pp.length) p.push(`${cond} { ${pp.join('\n')} }`)
                } else {
                    p.push(rule.cssText)
                }
            }
        }

        for (const sheet of Array.from(doc.styleSheets)) {
            try {
                split(sheet.cssRules, scoped, plain)
            } catch {
                continue
            }
            if (sheet.ownerNode instanceof win.HTMLLinkElement || sheet.ownerNode instanceof win.HTMLStyleElement) sheet.disabled = true
        }

        const a = doc.createElement('style')
        a.textContent = `@layer origam.components {\n${scoped.join('\n')}\n}`
        doc.head.appendChild(a)
        const b = doc.createElement('style')
        b.textContent = plain.join('\n')
        doc.head.appendChild(b)

        const after = snap()
        const flips: Record<string, number> = {}
        before.forEach((row, i) => row.forEach((v, j) => {
            if (v !== after[i][j]) flips[channels[j]] = (flips[channels[j]] ?? 0) + 1
        }))

        return { utility: targets.length, flips }
    }, { channels: CHANNELS })

test.describe('#391 — @layer blast radius across the catalogue', () => {
    test.setTimeout(30 * 60 * 1000)

    /**
     * POSITIVE CONTROL (not opt-in: one page, instant) — a sweep that reports 0 flips and an
     * instrument that cannot flip look identical. Here a node carrying a scoped rule (0,2,0) and
     * a DS utility (0,1,0) on the same channel MUST flip once the scoped rule is layered.
     */
    test('positive control — the instrument flips a scoped-vs-utility conflict', async ({ page }) => {
        await openBench(page, instance('OrigamBtn', { text: 'Sample' }), true)
        await page.evaluate(() => {
            const style = document.createElement('style')
            style.textContent = '.pc-probe[data-v-pc]{border-top-width:1px;border-top-style:solid}'
            document.head.appendChild(style)
            const el = document.createElement('div')
            el.className = 'pc-probe origam--border-thick'
            el.setAttribute('data-v-pc', '')
            document.body.appendChild(el)
        })

        const res = await layerFlips(page)

        expect(res.flips['border-top-width'] ?? 0, 'layering the scoped rule must flip the probe\'s border width').toBeGreaterThan(0)
    })

    test('counts every declaration that would flip under @layer — opt-in LAYER_PROBE_SWEEP=1', async ({ page }) => {
        test.skip(!process.env.LAYER_PROBE_SWEEP, 'opt-in: set LAYER_PROBE_SWEEP=1')

        const names = readdirSync(CATALOG_DIR).filter((f) => f.endsWith('.json')).map((f) => f.replace(/\.json$/, '')).sort()

        const perChannel: Record<string, number> = Object.fromEntries(CHANNELS.map((c) => [c, 0]))
        const hitComponents = new Set<string>()
        const notMountable: string[] = []
        let scanned = 0
        let elementsWithUtility = 0

        const flipsByComponent: Record<string, number> = {}

        for (const name of names) {
            await page.goto(benchUrl([instance(name, propsFor(name))], true), { waitUntil: 'domcontentloaded' })

            const html = page.locator('html')

            // ready, or an error code — never wait out a failing mount (`openBench` would for 20 s)
            await expect.poll(async () => (await html.getAttribute('data-playground-error')) ?? (await html.getAttribute('data-playground-ready')), { timeout: 20_000 }).not.toBeNull()

            if ((await html.getAttribute('data-playground-error')) !== null) {
                notMountable.push(name)
                continue
            }

            const res = await layerFlips(page)

            scanned++
            elementsWithUtility += res.utility
            for (const [ch, n] of Object.entries(res.flips)) {
                perChannel[ch] += n
                hitComponents.add(name)
                flipsByComponent[name] = (flipsByComponent[name] ?? 0) + n
            }
        }

        console.log('\n=== @layer blast radius (every catalogued component, mounted with every tokenised prop it declares) ===')
        console.log(`catalogued: ${names.length} | mounted and scanned: ${scanned} | not mountable alone: ${notMountable.length}`)
        console.log(`elements carrying a utility class: ${elementsWithUtility}`)
        console.log(`components with >=1 flipped declaration: ${hitComponents.size}`)
        for (const [ch, n] of Object.entries(perChannel)) console.log(`  ${ch.padEnd(18)} ${n} flipped declaration(s)`)
        console.log(`\ncomponents affected: ${Array.from(hitComponents).sort().join(', ')}`)
        console.log(`not mountable alone: ${notMountable.join(', ')}`)

        expect(scanned, 'sweep must have scanned components').toBeGreaterThan(0)
        // every catalogued component is accounted for: scanned or named as not mountable
        expect(scanned + notMountable.length).toBe(names.length)
    })
})
