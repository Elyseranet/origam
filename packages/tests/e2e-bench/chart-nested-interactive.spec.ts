import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { CHART_SCENES } from './_support/chart-scenes'
import { instance, openBench } from './_support/bench'

/**
 * #1318 / #1153 — a chart `<svg>` must not be `role="img"` while its data
 * points are focusable `role="button"` (axe `nested-interactive`, WCAG 4.1.2).
 * Migrated from `e2e/chart-nested-interactive.spec.ts` (#1727, L1).
 *
 * Measured BEFORE the fix: every chart reported one violation per Variant —
 * Cartesian 48 buttons in the sampled Variants, Heatmap 504, Sankey 42,
 * Candlestick 42… The root `<svg>` is now `role="group"` (`CHART_SVG_ROLE`), the
 * points keep `role="button"` + `tabindex="0"`.
 *
 * Histoire swept the first 4 Variants of every chart story, read from the served
 * `histoire.json`; the bench has no Variant catalogue, so each of the 22 charts is
 * swept over its scene of `_support/chart-scenes.ts` (the story fixture), and the
 * cartesian chart over the six `type`s that draw different markup. The positive
 * control stays: the probe must see focusable points, or a green sweep proves nothing.
 */

// Charts measured with focusable points before the fix.
const WITH_POINTS = ['cartesian', 'heatmap', 'sankey']

const CARTESIAN_TYPES = ['line', 'column', 'area', 'scatter', 'bar']

for (const base of CHART_SCENES) {
    const id = `origamchart${ base.suffix }`
    test(`${ id } : no nested-interactive`, async ({ page }) => {
        test.setTimeout(120_000)
        const variants = base.suffix === 'cartesian'
            ? CARTESIAN_TYPES.map((type) => ({ label: type, props: { ...base.props, type } }))
            : [{ label: 'default', props: base.props }]

        let swept = 0
        let focusablePoints = 0
        for (const variant of variants) {
            await openBench(page, instance(base.component, { ...variant.props, height: 400 }, { id: 'c' }))
            if (!(await page.locator('svg').first().waitFor({ timeout: 8_000 }).then(() => true, () => false))) continue
            swept++
            focusablePoints += await page.locator('svg [role="button"]').count()
            // The roots that hold points must not be an image.
            expect(await page.locator('svg[role="img"] [role="button"]').count()).toBe(0)
            const results = await new AxeBuilder({ page }).withRules(['nested-interactive']).analyze()
            expect(results.violations.map((v) => v.nodes.map((n) => n.target.join(' ')))).toEqual([])
        }
        expect(swept, `${ id }: at least one scene rendered an svg`).toBeGreaterThan(0)
        // Positive control: the probe must actually see focusable points.
        if (WITH_POINTS.includes(base.suffix)) expect(focusablePoints).toBeGreaterThan(0)
    })
}
