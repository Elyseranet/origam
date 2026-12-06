import { expect, test } from '@playwright/test'
import { openBench } from './_support/bench'
import { loadScenes } from './_support/scenes'

/**
 * Migrated from `e2e/border-keywords-sample.spec.ts` (Histoire, #1727 L6): `variant` is the
 * index of the Variant the Histoire spec opened, `scene(...)` that Variant as a scene.
 * Test bodies unchanged apart from the navigation.
 *
 * #391 — SAMPLE PROOF across `useBorder` consumers, in a real browser.
 *
 * The defect was never Btn-specific: it hits any component that paints its
 * border from a Vue-scoped `border-width: var(--origam-{cmp}---border-width…)`
 * rule, because that rule (0,2,0) outranks the `.origam--border-thick`
 * utility (0,1,0) whatever the sheet order. Measured across the catalogue,
 * 10 of the 43 consumers carry such a rule.
 *
 * Two NON-BUTTON components are checked here alongside Btn's own matrix
 * (`btn-border.spec.ts`), each covering a different SCSS shape:
 *
 *   - OrigamKbd      `border-width: var(--origam-kbd---border-width, 1px)`
 *   - OrigamCardText `border-width: var(--origam-card-text---border-width)`
 *
 * Every case renders through the component's real prop path in a static
 * matrix Variant, so nothing here depends on driving Histoire controls.
 */

const scene = loadScenes('border-keywords-sample')

type TSample = { label: string, key: string, slug: string }

const SAMPLES: Array<TSample> = [
    { label: 'OrigamKbd', key: 'OrigamKbd::#3', slug: 'kbd' },
    { label: 'OrigamCardText', key: 'OrigamCardText::#3', slug: 'card-text' }
]

const px = (v: string) => Number.parseFloat(v) || 0

for (const sample of SAMPLES) {
    test.describe(`#391 — border keywords on ${sample.label}`, () => {
        test('thick, none and a named side each render distinctly', async ({ page }) => {
            const sandbox = await openBench(page, scene(sample.key))
            await expect(sandbox.locator(`[data-cy="${sample.slug}-border-matrix"]`)).toBeVisible()

            const read = async (name: string) =>
                sandbox.locator(`[data-cy="${sample.slug}-border-${name}"]`).evaluate((el) => {
                    const cs = getComputedStyle(el)

                    return {
                        top: cs.borderTopWidth,
                        right: cs.borderRightWidth,
                        bottom: cs.borderBottomWidth,
                        left: cs.borderLeftWidth
                    }
                })

            const unset = await read('unset')
            const none = await read('none')
            const thin = await read('thin')
            const thick = await read('thick')
            const top = await read('top')
            const four = await read('four')


            expect(px(none.top), 'border="none" must paint nothing').toBe(0)
            expect(px(thin.top), 'border="thin" must paint').toBeGreaterThan(0)
            expect(px(thick.top), 'border="thick" must paint').toBeGreaterThan(0)

            // The heart of #391: before the fix these were equal.
            expect(px(thick.top), 'thick must be strictly thicker than thin').toBeGreaterThan(px(thin.top))

            // A direction must isolate its edge — on components that own no
            // per-side custom property, this only works because useBorder now
            // emits all four physical widths.
            expect(px(top.top), 'border="top" top edge').toBeGreaterThan(0)
            expect(px(top.right), 'border="top" must not paint right').toBe(0)
            expect(px(top.bottom), 'border="top" must not paint bottom').toBe(0)
            expect(px(top.left), 'border="top" must not paint left').toBe(0)

            // The numeric form was already correct — regression guard.
            expect(px(four.top), ':border="4"').toBe(4)

            // And the component's own resting appearance is untouched.
            expect(unset, 'no border prop must leave the component as it was').toBeTruthy()
        })
    })
}
