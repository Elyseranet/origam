import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { AXE_TAGS, IGNORED_RULES, IMPACT_FAIL_LEVEL } from '../a11y/_support/axe-policy.const'
import { A11Y_BASELINE_PATH, diffViolations, loadViolationBaseline, type TViolationBaseline } from '../a11y/_support/violation-baseline'
import { openBench } from './_support/bench'
import type { IPlaygroundInstance } from '../../playground/src/interfaces/Scene/playground-instance.interface'

/*
 * Component a11y sweep on the playground bench — the migration of
 * `a11y/components.spec.ts` (#1727, L6). Same verdict chain as the Histoire
 * sweep, shared rather than copied: axe tags, `IGNORED_RULES`,
 * `IMPACT_FAIL_LEVEL`, the "violation touches an `origam-*` node" filter, and the
 * one-way baseline with the SAME keys (`<Name>::default`,
 * `<Name>::<Variant title>`) read from `a11y-violations.baseline.json`.
 *
 * The Histoire sweep axed Variant index 0 of each story, plus 7 hand-written
 * "intent" Variants. `_support/a11y-scenes.json` holds each of those Variants as
 * a scene, generated from the story source (init-state evaluated, `state.x`
 * resolved, `v-for` unrolled, native wrappers as `html:<tag>`). Each entry lists
 * what the generator could NOT carry over (`approximations`: a scoped slot, a
 * function prop, a mixed text/markup slot).
 *
 * ⛔ #573 — a verdict on an empty page is refused: `openBench` fails on any scene
 * error flag, and the test demands a rendered `[data-playground-instance]`.
 *
 * UPDATE_A11Y_BASELINE=1 rewrites the baseline from the real sweep (reviewed
 * update only), exactly as the Histoire sweep did.
 */
const HERE = dirname(fileURLToPath(import.meta.url))

interface ISceneEntry { variant: string, roots: IPlaygroundInstance[], approximations: string[] }

const SCENES: Record<string, ISceneEntry> = JSON.parse(readFileSync(join(HERE, '_support', 'a11y-scenes.json'), 'utf8'))

/**
 * Catalogue components not swept. ⛔ Not declared compliant: the Histoire sweep had no story for
 * them either (218 swept of 223 catalogued then), so this is the honest size of what the gate
 * does not look at. It must shrink — each needs a scene of its own.
 */
const NO_STORY = 'no story in Histoire, never swept; only reachable as a child of its parent'
const UNSWEPT: Readonly<Record<string, string>> = {
    OrigamItemGroupItem: NO_STORY,
    OrigamTab: NO_STORY,
    OrigamTabPanel: NO_STORY,
    OrigamTabPanels: NO_STORY,
    OrigamTextareaFieldRichToolbar: NO_STORY,
    // swept by Histoire's `Design` Variant; not mountable on the bench — INTERNAL_COMPONENTS (#1249, G5, see catalog-scope.spec.ts)
    OrigamListChildren: 'internal component, not in the catalogue (G5)',
    OrigamVirtualScrollItem: 'internal component, not in the catalogue (G5)'
}

/**
 * ⛔ Waiver NOT granted — needs the owner. On the bench `OrigamVirtualScroll`'s `Design` scene raises
 * `scrollable-region-focusable` (serious): its 320px scroll region holds 200 non-focusable rows. The
 * Histoire sweep did not report it on the same Variant (same component, same props, scrollHeight
 * 9552 > clientHeight 320 measured there too), so either the bench exposes a real defect Histoire's
 * iframe hid, or the two environments disagree for a reason not found. Baseline entry or DS fix is
 * the owner's call; until then the test is skipped, visibly, instead of waived.
 */
const PENDING_DECISION = new Set<string>(['OrigamVirtualScroll::default'])

const UPDATE_BASELINE = process.env.UPDATE_A11Y_BASELINE === '1'
const collectedBaseline: TViolationBaseline = UPDATE_BASELINE ? { ...loadViolationBaseline() } : {}

test('inventaire — chaque composant du catalogue est balayé ou explicitement reconnu non balayé', () => {
    const catalog = JSON.parse(readFileSync(join(HERE, '..', '..', 'playground', 'src', 'assets', 'catalog-index.json'), 'utf8')) as { name: string }[]
    const swept = new Set(Object.keys(SCENES).filter((k) => k.endsWith('::default')).map((k) => k.slice(0, -'::default'.length).replace(/\.(emits|slots)$/, '')))
    const unaccounted = catalog.map((c) => c.name).filter((n) => !swept.has(n) && !(n in UNSWEPT))

    console.log(`[a11y] couverture : ${swept.size} composants balayés sur ${catalog.length} au catalogue`)
    expect(unaccounted, `composant(s) du catalogue hors balayage — ajoute leur scène ou une raison à UNSWEPT : ${unaccounted.join(', ')}`).toEqual([])
})

for (const [key, scene] of Object.entries(SCENES)) {
    const name = key.split('::')[0]
    const runner = PENDING_DECISION.has(key) ? test.fixme : test
    runner(`a11y — ${key} (bench)`, async ({ page }) => {
        await openBench(page, scene.roots, true)
        await expect(page.locator('[data-playground-instance]'), `${name}: nothing rendered — no a11y verdict on an empty page (#573)`).not.toHaveCount(0)
        // let entry transitions settle before reading the a11y tree
        await page.waitForTimeout(1500)

        const results = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze()
        const all = results.violations
            .filter((v) => !IGNORED_RULES.has(v.id))
            .filter((v) => v.nodes.some((n) => n.target.some((t) => String(t).includes('origam-'))))
        const blocking = all.filter((v) => IMPACT_FAIL_LEVEL.includes(v.impact as never))

        for (const v of all) console.log(`  ${IMPACT_FAIL_LEVEL.includes(v.impact as never) ? '✗' : '·'} ${key} ${v.id} (${v.impact}): ${v.help}`)

        const ruleIds = blocking.map((v) => v.id)
        if (UPDATE_BASELINE) {
            if (ruleIds.length > 0) collectedBaseline[key] = [...new Set(ruleIds)].sort()
            else delete collectedBaseline[key]
            return
        }
        const { newViolations, staleEntries } = diffViolations(key, ruleIds)
        expect(newViolations, `${name}: NEW blocking a11y violation(s) for "${key}" — ${newViolations.join(', ')}`).toEqual([])
        expect(staleEntries, `${name}: stale baseline entry(ies) for "${key}" — remove ${staleEntries.join(', ')} from ${A11Y_BASELINE_PATH}`).toEqual([])
    })
}

if (UPDATE_BASELINE) {
    test.afterAll(async () => {
        const { writeFileSync } = await import('node:fs')
        const sorted: TViolationBaseline = {}
        for (const k of Object.keys(collectedBaseline).sort()) sorted[k] = collectedBaseline[k]
        writeFileSync(A11Y_BASELINE_PATH, JSON.stringify(sorted, null, 4) + '\n')
    })
}
