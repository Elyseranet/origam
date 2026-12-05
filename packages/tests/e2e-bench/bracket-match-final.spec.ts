import { expect, test } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * #511 — OrigamBracketMatch posed `origam-bracket-match--final` on the DOM
 * (`is-final="true"`) with NO matching `&--final` SCSS rule: a final match
 * rendered pixel-identical to a normal one. jsdom cannot resolve scoped
 * SCSS custom properties, so this class -> real computed style link can only
 * be proven against a real browser.
 *
 * Migrated from `e2e/bracket-match-final.spec.ts` (#1727, L7b): the `Is Final`
 * HstCheckbox of the `Functional` Variant becomes `setProps` (and the checkbox
 * no longer needs its starting state to be known: the prop is set, not toggled).
 */
const MATCH_COMPLETED = {
    id: 'm1',
    competitorA: { id: 't1', name: 'T1', seed: 1 },
    competitorB: { id: 'g2', name: 'G2', seed: 4 },
    scoreA: 2,
    scoreB: 1,
    winnerId: 't1',
    status: 'completed'
}

test.describe('OrigamBracketMatch — #511 --final renders a real, distinct style', () => {
    test('isFinal=true changes background-color / border-color vs a non-final match', async ({ page }) => {
        await openBench(page, instance('html:div', { style: 'width: 260px' }, {
            id: 'shell',
            children: {
                default: [instance('OrigamBracketMatch', { match: MATCH_COMPLETED, status: 'live', isFinal: false, interactive: true, tag: 'div' }, { id: 'match' })]
            }
        }))
        const match = page.locator('.origam-bracket-match').first()
        await expect(match).toBeVisible()
        await expect(match).not.toHaveClass(/origam-bracket-match--final/)

        const readStyle = () => match.evaluate(el => {
            const cs = getComputedStyle(el)
            return { background: cs.backgroundColor, border: cs.borderColor, shadow: cs.boxShadow }
        })
        const baseline = await readStyle()

        await setProps(page, 'match', { isFinal: true })
        await expect(match).toHaveClass(/origam-bracket-match--final/)

        // `.origam-bracket-match` declares `transition: border-color 120ms ease,
        // box-shadow 120ms ease`: poll until the value settles past the baseline.
        await expect.poll(async () => {
            const final = await readStyle()
            return final.background !== baseline.background
                || final.border !== baseline.border
                || final.shadow !== baseline.shadow
        }, { timeout: 5000 }).toBe(true)
    })
})
