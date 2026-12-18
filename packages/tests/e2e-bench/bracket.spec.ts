import { expect, test, type Page } from '@playwright/test'
import { benchEvents, instance, openBench, setProps } from './_support/bench'
import { DOUBLE_ELIM_4, ROUND_ROBIN_4, SINGLE_ELIM_4, SINGLE_ELIM_8 } from './_support/bracket-data'

/**
 * OrigamBracket — runtime probes for every prop / variant exposed by the story.
 * Each block targets one orthogonal facet:
 *
 *   - Default: the bracket mounts with the ARIA contract (`role="region"`,
 *     `aria-label`, each round becomes a `role="group"` with `aria-labelledby`
 *     pointing at its title heading).
 *   - Variant: the tree DOM (`__tree`) for tree variants vs the table DOM
 *     (`__round-robin`) for round-robin.
 *   - Direction / Density: the modifier class flips with the prop.
 *   - Slot — match / competitor: custom DOM emitted by the consumer appears in
 *     the rendered tree.
 *   - Emit — match-click: clicking a match is logged by the bench.
 *
 * Migrated from `e2e/bracket.spec.ts` (#1727, L7b): rounds data in
 * `_support/bracket-data.ts`, the `Variant` / `Direction` / `Density` HstSelects
 * become `setProps` on the mounted bracket, the scoped slots live in the
 * `test:BracketSlots` fixture, and the emit tests read the bench event log
 * instead of only asserting "does not throw".
 */
const SHELL = 'display: flex; flex-direction: column; gap: 24px; padding: 16px; overflow: auto'

const designScene = () => instance('OrigamBracket', {
    rounds: DOUBLE_ELIM_4, variant: 'double-elimination', direction: 'horizontal', color: 'primary',
    showRoundTitles: true, showScores: true, showSeed: false
}, { id: 'bracket' })

const playgroundScene = () => instance('html:div', { style: SHELL, 'data-cy': 'bracket-playground' }, {
    id: 'shell',
    children: {
        default: [instance('OrigamBracket', {
            rounds: SINGLE_ELIM_8, variant: 'single-elimination', direction: 'horizontal', density: 'default', color: 'primary',
            showRoundTitles: true, showScores: true, showSeed: false, interactive: true, 'data-cy': 'bracket-playground-host'
        }, { id: 'bracket' })]
    }
})

const eventScene = (dataCy: string) => instance('html:div', { style: SHELL }, {
    id: 'shell',
    children: { default: [instance('OrigamBracket', { rounds: SINGLE_ELIM_4, 'data-cy': dataCy }, { id: 'bracket' })] }
})

const classOf = (page: Page) => page.locator('.origam-bracket').first().evaluate(el => el.className)

test.describe('OrigamBracket — ARIA contract (Playground)', () => {
    test('mounts with role="region" and aria-label', async ({ page }) => {
        await openBench(page, playgroundScene())

        const region = page.locator('[data-cy="bracket-playground-host"]').first()
        await expect(region).toBeVisible()

        await expect(region).toHaveAttribute('role', 'region')
        await expect(region).toHaveAttribute('aria-label', /Tournament/)
    })

    test('each round is a group with aria-labelledby pointing at its title', async ({ page }) => {
        await openBench(page, playgroundScene())

        const round0 = page.locator('[data-cy="origam-bracket-round-0"]').first()
        await expect(round0).toBeVisible()

        await expect(round0).toHaveAttribute('role', 'group')

        const labelId = await round0.getAttribute('aria-labelledby')
        expect(labelId).toBeTruthy()

        await expect(page.locator(`#${labelId}`)).toBeVisible()
    })

    test('each match advertises role="group" with a vs aria-label', async ({ page }) => {
        await openBench(page, playgroundScene())

        const firstMatch = page.locator('.origam-bracket-match').first()
        await expect(firstMatch).toBeVisible()
        await expect(firstMatch).toHaveAttribute('role', 'group')

        expect(await firstMatch.getAttribute('aria-label')).toMatch(/versus|vs/i)
    })

    test('renders 8-player single-elim: 3 rounds, 4 + 2 + 1 matches', async ({ page }) => {
        await openBench(page, playgroundScene())

        await expect(page.locator('[data-cy^="origam-bracket-round-"]')).toHaveCount(3)
        await expect(page.locator('[data-cy="origam-bracket-round-0"] .origam-bracket-match')).toHaveCount(4)
        await expect(page.locator('[data-cy="origam-bracket-round-1"] .origam-bracket-match')).toHaveCount(2)
        await expect(page.locator('[data-cy="origam-bracket-round-2"] .origam-bracket-match')).toHaveCount(1)
    })
})

// "variant" / "direction" / "density" are single dynamic controls on the "Design"
// Variant (one bracket rendered at a time): each test drives the prop through its
// values sequentially, on the mounted instance, using the structural `.origam-bracket` anchor.

test.describe('OrigamBracket — variant', () => {
    test('tree DOM for single/double-elim, table DOM for round-robin', async ({ page }) => {
        await openBench(page, designScene())
        const bracket = page.locator('.origam-bracket').first()

        await setProps(page, 'bracket', { variant: 'single-elimination', rounds: SINGLE_ELIM_4 })
        await expect(bracket).toBeVisible()
        await expect.poll(() => classOf(page)).toContain('origam-bracket--variant-single-elimination')
        await expect(bracket.locator('.origam-bracket__tree')).toHaveCount(1)

        await setProps(page, 'bracket', { variant: 'double-elimination', rounds: DOUBLE_ELIM_4 })
        await expect.poll(() => classOf(page)).toContain('origam-bracket--variant-double-elimination')
        // Double-elimination's own wrapper is `.origam-bracket__double`, NOT
        // `.origam-bracket__tree`: the Histoire test never asserted the `__tree` count on double.

        await setProps(page, 'bracket', { variant: 'round-robin', rounds: ROUND_ROBIN_4 })
        await expect.poll(() => classOf(page)).toContain('origam-bracket--variant-round-robin')
        // Round-robin uses a table-like DOM (no tree wrapper).
        await expect(bracket.locator('.origam-bracket__tree')).toHaveCount(0)
        await expect(bracket.locator('.origam-bracket__round-robin')).toHaveCount(1)
    })

    test('double-elimination groups winner / loser / grand-final in order', async ({ page }) => {
        // "Design"'s init-state already sets variant: DOUBLE_ELIMINATION.
        await openBench(page, designScene())

        const bracket = page.locator('.origam-bracket').first()
        await expect(bracket).toBeVisible()

        const titles = await bracket.locator('.origam-bracket-round__title').allInnerTexts()
        // Winner rounds first, then loser, then grand final.
        expect(titles[0].toLowerCase()).toContain('winner')
        expect(titles[titles.length - 1].toLowerCase()).toContain('grand')
    })
})

test.describe('OrigamBracket — direction', () => {
    test('horizontal vs vertical flip modifier class', async ({ page }) => {
        await openBench(page, designScene())

        // "Design"'s init-state already sets direction: HORIZONTAL.
        await expect(page.locator('.origam-bracket').first()).toBeVisible()
        expect(await classOf(page)).toContain('origam-bracket--direction-horizontal')

        await setProps(page, 'bracket', { direction: 'vertical' })
        await expect.poll(() => classOf(page)).toContain('origam-bracket--direction-vertical')
    })
})

test.describe('OrigamBracket — density', () => {
    test('compact vs default applies the matching modifier class', async ({ page }) => {
        await openBench(page, designScene())

        await setProps(page, 'bracket', { density: 'default' })
        await expect(page.locator('.origam-bracket').first()).toBeVisible()
        await expect.poll(() => classOf(page)).toContain('origam-bracket--density-default')

        await setProps(page, 'bracket', { density: 'compact' })
        await expect.poll(() => classOf(page)).toContain('origam-bracket--density-compact')
    })
})

test.describe('OrigamBracket — slots', () => {
    test('match slot replaces the default match card', async ({ page }) => {
        await openBench(page, instance('test:BracketSlots', { host: 'bracket', filled: 'match' }, { id: 'slots' }))

        await expect(page.locator('[data-cy="bracket-slot-match-card"]').first()).toBeVisible()

        // Default match card should NOT render when the slot is provided.
        await expect(page.locator('[data-cy="bracket-slot-match-host"]').first().locator('.origam-bracket-match')).toHaveCount(0)
    })

    test('competitor slot replaces the default row', async ({ page }) => {
        // #388 — `OrigamBracketRound` never forwarded its `#competitor` slot into the
        // `<OrigamBracketMatch>` it renders, so `OrigamBracketCompetitor` always rendered
        // even with a custom `#competitor` slot at `OrigamBracket` level. Fixed by
        // relaying `$slots.competitor` from `OrigamBracketRound.vue`.
        await openBench(page, instance('test:BracketSlots', { host: 'bracket', filled: 'competitor' }, { id: 'slots' }))

        await expect(page.locator('[data-cy="bracket-slot-competitor-row"]').first()).toBeVisible()
        await expect(page.locator('[data-cy="bracket-slot-competitor-host"]').first().locator('.origam-bracket-competitor')).toHaveCount(0)
    })
})

test.describe('OrigamBracket — emit match-click', () => {
    test('clicking a match fires match-click', async ({ page }) => {
        await openBench(page, eventScene('bracket-emit-match-click-host'))

        const host = page.locator('[data-cy="bracket-emit-match-click-host"]').first()
        await expect(host).toBeVisible()

        // Click the divider between the two competitor rows — it is guaranteed not to be
        // inside .origam-bracket-competitor, so handleMatchClick will not bail out and
        // will emit 'click' → 'match-click'. The divider is a 1px-tall `<hr>`: a real
        // pointer click hit-tests the taller neighbouring competitor row, so the DOM click
        // event is dispatched on the divider directly.
        const matchDivider = host.locator('.origam-bracket-match .origam-bracket-match__divider').first()
        await expect(matchDivider).toBeVisible()
        await matchDivider.dispatchEvent('click')

        // stronger than the Histoire version (render + click + "no throw"): the emit is logged
        await expect(benchEvents(page).first()).toContainText('match-click')
    })
})

// ─── OrigamBracketRound ─────────────────────────────────────────────────────
//
// #388 — the story had NO Events-*/Slots-* Variants for this component's 3 emits
// + 2 slots, so nothing proved at runtime that Round actually emits/forwards anything.

const roundScene = (dataCy?: string) => instance('html:div', { style: 'width: 280px', ...(dataCy ? { 'data-cy': dataCy } : {}) }, {
    id: 'shell',
    children: {
        default: [instance('OrigamBracketRound', { round: SINGLE_ELIM_4_ROUND(), index: 0, totalRounds: 3 }, { id: 'round' })]
    }
})

// the story's SAMPLE_ROUND: one completed quarter-final
function SINGLE_ELIM_4_ROUND () {
    return {
        id: 'qf',
        title: 'Quarter-finals',
        matches: [{
            id: 'sm1',
            competitorA: { id: 't1', name: 'T1', seed: 1 },
            competitorB: { id: 'g2', name: 'G2', seed: 4 },
            scoreA: 2,
            scoreB: 1,
            winnerId: 't1',
            status: 'completed'
        }]
    }
}

test.describe('OrigamBracketRound — emits', () => {
    test('match-click: clicking a match divider is logged', async ({ page }) => {
        await openBench(page, roundScene('round-emit-match-click'))

        const host = page.locator('[data-cy="round-emit-match-click"]').first()
        await expect(host).toBeVisible()

        const matchDivider = host.locator('.origam-bracket-match .origam-bracket-match__divider').first()
        await expect(matchDivider).toBeVisible()
        await matchDivider.dispatchEvent('click')

        await expect(benchEvents(page).first()).toContainText('match-click')
    })

    test('competitor-click: clicking a competitor row is logged', async ({ page }) => {
        await openBench(page, roundScene('round-emit-competitor-click'))

        const row = page.locator('[data-cy="round-emit-competitor-click"] .origam-bracket-competitor').first()
        await expect(row).toBeVisible()
        await row.click()

        // the first row is the winner, so `winner-click` is logged right after (newest first)
        await expect(benchEvents(page).filter({ hasText: 'competitor-click' })).not.toHaveCount(0)
    })

    test('winner-click: clicking the winning competitor row is logged', async ({ page }) => {
        await openBench(page, roundScene('round-emit-winner-click'))

        const winnerRow = page.locator('[data-cy="round-emit-winner-click"] .origam-bracket-competitor--winner').first()
        await expect(winnerRow).toBeVisible()
        await winnerRow.click()

        await expect(benchEvents(page).first()).toContainText('winner-click')
    })
})

test.describe('OrigamBracketRound — slots', () => {
    test('round-title slot replaces the default heading', async ({ page }) => {
        await openBench(page, instance('test:BracketSlots', { host: 'round', filled: 'round-title' }, { id: 'slots' }))

        const custom = page.locator('[data-cy="round-slot-title"]').first()
        await expect(custom).toBeVisible()
        await expect(custom).toContainText('Quarter-finals')
    })

    test('match slot replaces the default match card', async ({ page }) => {
        await openBench(page, instance('test:BracketSlots', { host: 'round', filled: 'match' }, { id: 'slots' }))

        const custom = page.locator('[data-cy="round-slot-match"]').first()
        await expect(custom).toBeVisible()
        await expect(custom).toContainText('T1 vs G2')

        // The default match card must not ALSO render.
        await expect(page.locator('.origam-bracket-match')).toHaveCount(0)
    })

    test('competitor slot replaces the default row (#388 fix, proven again from the Round story directly)', async ({ page }) => {
        await openBench(page, instance('test:BracketSlots', { host: 'round', filled: 'competitor' }, { id: 'slots' }))

        await expect(page.locator('[data-cy="round-slot-competitor"]')).toHaveCount(2)

        // The default competitor row must not ALSO render (no duplication).
        await expect(page.locator('.origam-bracket-competitor')).toHaveCount(0)
    })
})

test.describe('OrigamBracket — layout tokens (#1282)', () => {
    const measure = (page: Page) => page.evaluate(() => {
        const tree = document.querySelector('.origam-bracket__tree') as HTMLElement
        const round = document.querySelector('.origam-bracket__round') as HTMLElement
        const title = round.querySelector('.origam-bracket-round__title') as HTMLElement
        return {
            roundWidth: round.getBoundingClientRect().width,
            roundMinHeight: getComputedStyle(round).minHeight,
            treeWidth: tree.getBoundingClientRect().width,
            container: (tree.parentElement as HTMLElement).clientWidth,
            titleAlign: getComputedStyle(title).textAlign
        }
    })

    test('defaults unchanged, then tokens set on the bracket reshape the layout', async ({ page }) => {
        await openBench(page, playgroundScene())
        await expect(page.locator('.origam-bracket__round').first()).toBeVisible()

        const before = await measure(page)
        expect(before.roundWidth).toBe(240)
        expect(before.roundMinHeight).not.toBe('0px')
        expect(before.titleAlign).toBe('center')

        await page.locator('.origam-bracket').first().evaluate(el => {
            el.style.setProperty('--origam-bracket-tree---width', '100%')
            el.style.setProperty('--origam-bracket-round---width', 'auto')
            el.style.setProperty('--origam-bracket-round---flex', '1 1 0')
            el.style.setProperty('--origam-bracket-round---min-height', '0px')
            el.style.setProperty('--origam-bracket-round-title---text-align', 'start')
        })
        await page.waitForTimeout(300)

        const after = await measure(page)
        expect(after.roundMinHeight).toBe('0px')
        expect(after.titleAlign).toBe('start')
        expect(after.roundWidth).not.toBe(240)
        expect(after.treeWidth).toBeLessThanOrEqual(after.container)
    })
})

test.describe('OrigamBracket — connectors prop (#1282)', () => {
    test('connectors=false removes every connector path, true restores them', async ({ page }) => {
        await openBench(page, playgroundScene())
        const paths = page.locator('.origam-bracket__connector')
        await expect(paths.first()).toBeAttached()

        await setProps(page, 'bracket', { connectors: false })
        await expect(paths).toHaveCount(0)
        await expect(page.locator('.origam-bracket__connectors')).toHaveCount(0)

        await setProps(page, 'bracket', { connectors: true })
        await expect(paths.first()).toBeAttached()
    })
})
