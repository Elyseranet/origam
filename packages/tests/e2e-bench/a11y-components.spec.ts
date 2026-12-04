import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { AXE_TAGS, IGNORED_RULES, IMPACT_FAIL_LEVEL } from '../a11y/_support/axe-policy.const'
import { diffViolations } from '../a11y/_support/violation-baseline'
import { instance, openBench } from './_support/bench'
import type { IPlaygroundInstance } from '../../playground/src/interfaces/Scene/playground-instance.interface'

/*
 * Component a11y sweep on the playground bench — pilot of the migration of
 * `a11y/components.spec.ts` (#1727). Same verdict chain as the Histoire sweep,
 * imported rather than copied: the axe tags, `IGNORED_RULES`,
 * `IMPACT_FAIL_LEVEL` (serious + critical block), the "violation touches an
 * `origam-*` node" filter, and the one-way baseline with the SAME keys
 * (`<Name>::default`), so both sweeps read one `a11y-violations.baseline.json`.
 *
 * The Histoire sweep axed Variant index 0 (`Design`) of each story; each scene
 * below is that Variant (its init-state, `undefined` keys dropped).
 *
 * ⛔ #573 — a verdict on an empty page is refused, and more strictly than
 * before: `openBench` fails on any scene error flag, and the test then demands
 * a rendered `[data-playground-instance]`, not merely "some `origam-*` class
 * somewhere" (the bench's own `<origam-app>` would satisfy that).
 *
 * Pilot scope: 5 of the 218 swept stories. The other 213 need their Design
 * Variant written as a scene — see the migration plan on #1727.
 */
const SWEPT: Record<string, IPlaygroundInstance> = {
    OrigamBtn: instance('OrigamBtn', { color: 'white', bgColor: 'primary', text: 'Button' }),
    OrigamAlert: instance('OrigamAlert', { text: 'Alert message.', title: 'Alert title' }),
    OrigamCard: instance('OrigamCard', { title: 'Card title', subtitle: 'Subtitle', text: 'Body text.', bgColor: 'primary' }),
    OrigamChip: instance('OrigamChip', { text: 'Chip', bgColor: 'primary' }),
    OrigamKbd: instance('OrigamKbd', { variant: 'outlined', combination: ['⌘', 'S'] })
}

for (const [name, scene] of Object.entries(SWEPT)) {
    test(`a11y — ${name} Design Variant (bench)`, async ({ page }) => {
        await openBench(page, scene)
        await expect(page.locator('[data-playground-instance]'), `${name}: nothing rendered — no a11y verdict on an empty page (#573)`).not.toHaveCount(0)
        await page.waitForTimeout(1500)

        const results = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze()
        const all = results.violations
            .filter((v) => !IGNORED_RULES.has(v.id))
            .filter((v) => v.nodes.some((n) => n.target.some((t) => String(t).includes('origam-'))))
        const blocking = all.filter((v) => IMPACT_FAIL_LEVEL.includes(v.impact as never))

        for (const v of all) console.log(`  ${IMPACT_FAIL_LEVEL.includes(v.impact as never) ? '✗' : '·'} ${name} ${v.id} (${v.impact}): ${v.help}`)

        const { newViolations, staleEntries } = diffViolations(`${name}::default`, blocking.map((v) => v.id))
        expect(newViolations, `${name}: NEW blocking a11y violation(s) — ${newViolations.join(', ')}`).toEqual([])
        expect(staleEntries, `${name}: stale baseline entry(ies) — ${staleEntries.join(', ')}`).toEqual([])
    })
}
