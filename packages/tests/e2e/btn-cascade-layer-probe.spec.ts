import { expect, test } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * #391 / #514 — CASCADE PROBE. Measures, in a real browser, what `@layer`
 * would actually do to this DS, so the decision rests on numbers instead of
 * reasoning.
 *
 * Two facts are in tension and BOTH are load-bearing:
 *
 *  1. A utility (`.origam--border-thick`, specificity (0,1,0)) LOSES to a Vue
 *     scoped rule (`.origam-btn[data-v-hash]`, (0,2,0)) regardless of sheet
 *     order. That is why `border="thick"` painted 1px — #391.
 *  2. `origam-utilities.css`'s own header says utilities are *"intended to be
 *     loaded BEFORE component-scoped SCSS so that `.origam-btn--variant-flat`
 *     can override `.origam--bg-primary`"*. So component rules are SUPPOSED
 *     to win some fights.
 *
 * `@layer` would settle (1) by putting component styles in an earlier layer —
 * a later/unlayered origin beats any specificity. This spec measures the
 * price of that: it layers the component sheets at runtime and reports every
 * declaration that flips.
 *
 * The probe builds its OWN elements carrying the competing classes rather
 * than mutating a Vue-rendered one — Vue re-patches a live element's class
 * list between an `evaluate` and a later assertion (the `alert.spec.ts`
 * trap), so mutation and measurement stay inside a single `evaluate`.
 */

/**
 * CATALOGUE SWEEP — the same layering, applied across every component story,
 * to size the blast radius instead of guessing it. Opt-in (it loads ~200
 * pages, minutes not seconds):
 *
 *   LAYER_PROBE_SWEEP=1 E2E_STATIC=1 E2E_HISTOIRE_PORT=6018 \
 *     pnpm exec playwright test btn-cascade-layer-probe --project=chromium
 *
 * For each story's first variant it snapshots the themed channels on every
 * rendered element that carries a `.origam--*` utility class — the only
 * elements where the utility-vs-scoped fight can even happen — layers the
 * scoped rules, and re-snapshots. A flip is a pixel that would visibly move
 * if the DS adopted `@layer`.
 */
test.describe('#391 — @layer blast radius across the catalogue', () => {
    test.skip(!process.env.LAYER_PROBE_SWEEP, 'opt-in: set LAYER_PROBE_SWEEP=1')
    test.setTimeout(30 * 60 * 1000)

    test('counts every declaration that would flip under @layer', async ({ page }) => {
        const CHANNELS = ['color', 'background-color', 'border-top-width', 'border-radius', 'box-shadow']

        const catalogueFile = resolve(dirname(fileURLToPath(import.meta.url)), '../../marketing/public/stories/histoire.json')
        const catalogue = JSON.parse(readFileSync(catalogueFile, 'utf8')) as { stories: Array<{ id: string, title: string }> }
        const stories = catalogue.stories.filter((s) => s.id.startsWith('components-'))

        const perChannel: Record<string, number> = Object.fromEntries(CHANNELS.map((c) => [c, 0]))
        const hitComponents = new Set<string>()
        let scanned = 0
        let elementsWithUtility = 0

        for (const story of stories) {
            await page.goto(`/stories/story/${story.id}?variantId=${story.id}-0`, { waitUntil: 'domcontentloaded' })

            const body = page.frameLocator('iframe[src*="__sandbox"]').locator('body')

            let res
            try {
                await body.waitFor({ state: 'attached', timeout: 8000 })
                res = await body.evaluate((bodyEl, { channels }) => {
                    const doc = bodyEl.ownerDocument
                    const win = doc.defaultView!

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
            } catch {
                continue
            }

            scanned++
            elementsWithUtility += res.utility
            for (const [ch, n] of Object.entries(res.flips)) {
                perChannel[ch] += n
                hitComponents.add(story.title)
            }
        }

         
        console.log('\n=== @layer blast radius (variant 0 of every component story) ===')
         
        console.log(`stories scanned: ${scanned}/${stories.length} | elements carrying a utility class: ${elementsWithUtility}`)
         
        console.log(`components with >=1 flipped declaration: ${hitComponents.size}`)
        for (const [ch, n] of Object.entries(perChannel)) {
             
            console.log(`  ${ch.padEnd(18)} ${n} flipped declaration(s)`)
        }
         
        console.log(`\ncomponents affected: ${Array.from(hitComponents).sort().join(', ')}`)

        expect(scanned, 'sweep must have scanned stories').toBeGreaterThan(0)
    })
})
