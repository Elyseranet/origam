import { expect, test } from '@playwright/test'

import { instance, openBench } from './_support/bench'

/**
 * OrigamStepper is deliberately absent: the analyzer lists it, but its always-on
 * `--density-default` modifier (0,2,0) beats both rules, so no order changes the
 * value (measured 8px / 8px) — a dead `padding` prop, not a tie.
 *
 * #2025 — a utility (`origam--p-*` / `origam--m-*`) and an unscoped component
 * default rule weigh the same (0,1,0). Prove it on the real element: take the
 * two REAL rules out of the built sheets, re-inject them as two fresh sheets,
 * and read the computed value in both orders. A tie flips with the order; a
 * deterministic winner does not.
 *
 * Both rules are moved in the SAME evaluate, and `transition` is switched off
 * on the element first (a mid-transition read measures the animation).
 */
interface IPair { component: string, prop: 'padding' | 'margin' | 'elevation', value: string, utility: string, element: string, property: string }

const PAIRS: IPair[] = [
    { component: 'OrigamCounter', prop: 'padding', value: '12', utility: 'origam--p-12', element: '.origam-counter', property: 'padding-inline-start' },
    { component: 'OrigamCode', prop: 'padding', value: '12', utility: 'origam--p-12', element: '.origam-code', property: 'padding-top' },
    { component: 'OrigamCode', prop: 'margin', value: '12', utility: 'origam--m-12', element: '.origam-code', property: 'margin-top' },
    { component: 'OrigamToolbar', prop: 'padding', value: '12', utility: 'origam--p-12', element: '.origam-toolbar', property: 'padding-inline-start' },
    { component: 'OrigamBottomNav', prop: 'margin', value: '12', utility: 'origam--m-12', element: '.origam-bottom-nav', property: 'margin-inline-start' },
    { component: 'OrigamList', prop: 'elevation', value: 'md', utility: 'origam--shadow-md', element: '.origam-list', property: 'box-shadow' }
]

for (const pair of PAIRS) {
    test(`tie measured — ${pair.component} ${pair.prop} → ${pair.property}`, async ({ page }) => {
        await openBench(page, instance(pair.component, { [pair.prop]: pair.value }))
        const utility = pair.utility

        const result = await page.evaluate(({ element, utility, property }) => {
            const el = document.querySelector(element) as HTMLElement
            if (!el) return { error: 'element not found' }
            if (!el.classList.contains(utility)) return { error: `no ${utility} on element: ${el.className}` }
            el.style.transition = 'none'

            const take = (selector: string) => {
                const found: string[] = []
                for (const sheet of Array.from(document.styleSheets)) {
                    let rules: CSSRuleList
                    try { rules = sheet.cssRules } catch { continue }
                    for (let i = rules.length - 1; i >= 0; i--) {
                        const r = rules[i]
                        if (r instanceof CSSStyleRule && r.selectorText === selector) { found.push(r.cssText); sheet.deleteRule(i) }
                    }
                }
                return found.reverse().join('\n')
            }
            const def = take(element)
            const uti = take(`.${utility}`)
            if (!def || !uti) return { error: `rule missing: default=${!!def} utility=${!!uti}` }

            const inject = (...css: string[]) => css.map(c => { const s = document.createElement('style'); s.textContent = c; document.head.append(s); return s })
            const read = () => getComputedStyle(el).getPropertyValue(property)

            let s = inject(def, uti); const utilityLast = read(); s.forEach(n => n.remove())
            s = inject(uti, def); const defaultLast = read(); s.forEach(n => n.remove())
            return { utilityLast, defaultLast }
        }, { element: pair.element, utility, property: pair.property })

        test.info().annotations.push({ type: 'measure', description: JSON.stringify(result) })
        expect(result).not.toHaveProperty('error')
        // the tie is CONFIRMED when the order alone changes the painted value
        expect((result as { utilityLast: string }).utilityLast).not.toBe((result as { defaultLast: string }).defaultLast)
    })
}
