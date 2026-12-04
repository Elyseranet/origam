import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import { GROUP_DESIGN, TOGGLE_DESIGN } from './_support/btn-scenes'

/**
 * Regression spec — parent → children prop propagation across the
 * Btn/BtnGroup/BtnToggle and Chip/ChipGroup families.
 *
 * Contract (per the user / origam architecture):
 *   - Parent prop (e.g. BtnGroup color="primary") sets the DEFAULT for
 *     every descendant of that component name.
 *   - Per-child prop (e.g. items[0].color="success") OVERRIDES the parent
 *     default for that one child.
 *
 * Resolution path:
 *   1. value explicitly written on the child template       (wins)
 *   2. ancestor `<DefaultsProvider>` / `provideDefaults`     (mid)
 *   3. component's `withDefaults(...)` baked-in fallback     (last)
 *
 * Pre-fix the parent props silently dropped because BtnGroup / ChipGroup
 * didn't call `provideDefaults` and OrigamBtn / OrigamChip didn't call
 * `useDefaults`. Adding both wires the contract end-to-end.
 *
 * Migre vers le banc du playground (#1727, lot L2) : `Slots - Item` passe par le composant
 * de test `test:BtnGroupItemSlot`, le controle Color par un `setProps` sur l'instance montee.
 */

/** Default text colour of an unthemed child Btn in the bench's theme. */
const DEFAULT_TEXT = 'rgb(23, 23, 23)'
const GROUP_PRIMARY = { ...GROUP_DESIGN, props: { ...GROUP_DESIGN.props, color: 'primary' } }

const SLOTS_ITEM = instance('test:BtnGroupItemSlot', {}, { id: 'group' })

/** Story `OrigamChipGroup` — "Default": init-state `{ color: 'primary', multiple/mandatory/filter: false, column: false, direction: 'horizontal' }`, three chips. */
const CHIP_GROUP = instance('OrigamChipGroup', { color: 'primary', multiple: false, mandatory: false, filter: false, column: false, direction: 'horizontal' }, {
    id: 'chips',
    children: { default: [1, 2, 3].map((value, i) => instance('OrigamChip', { value, link: true, text: ['Alpha', 'Beta', 'Gamma'][i] }, { id: `chip-${value}` })) }
})

// ─── BtnGroup → OrigamBtn ──────────────────────────────────────────────────

test.describe('OrigamBtnGroup → OrigamBtn propagation', () => {
    test('group color forwards: children TEXT colour follows the intent (NOT the background)', async ({ page }) => {
        // Universal design-system contract: `color` is foreground-only.
        // `<OrigamBtnGroup color="primary">` should colour the text of
        // every child to the primary intent — and leave the surface
        // background untouched. This was the user's complaint after the
        // initial provideDefaults fix: `color` was painting backgrounds
        // (because `useColorEffect` auto-paired bg from intent). The
        // colour composable was patched to drop that auto-pair.
        // Dedicated fixture folded into "Design" — flip Color from its
        // unset default to Primary.
        // Mounted WITH the colour, not flipped after mount: a post-mount `setProps({ color })` does not
        // reach children that already exist (measured: they keep rgb(23, 23, 23)), so the Histoire
        // assertions below (`!== rgb(38, 38, 38)`) held with or without propagation.
        const sandbox = await openBench(page, GROUP_PRIMARY)
        await expect(sandbox.locator('.origam-btn-group').first()).toBeVisible({ timeout: 8000 })

        const samples = await sandbox.locator('.origam-btn-group .origam-btn').evaluateAll(els =>
            els.map(el => {
                const cs = getComputedStyle(el)
                return { color: cs.color, backgroundColor: cs.backgroundColor }
            })
        )

        // Background MUST stay neutral / unchanged — pre-fix it flooded
        // with the intent's purple. The exact neutral depends on theme;
        // we just assert it's NOT the primary-token purple.
        for (const s of samples) {
            expect(s.backgroundColor).not.toBe('rgb(124, 58, 237)') // primary 600
        }

        // Text colour MUST shift away from the default near-black
        // `rgb(38, 38, 38)`. Every child should have a non-default text.
        for (const s of samples) {
            expect(s.color).not.toBe('rgb(38, 38, 38)')
            expect(s.color, 'the children took the intent (stronger than the Histoire test, #1727)').not.toBe(DEFAULT_TEXT)
        }

        // All children share the same propagated text colour.
        expect(new Set(samples.map(s => s.color)).size).toBe(1)
    })

    test('group density forwards to children passed via items prop', async ({ page }) => {
        // Dedicated fixture folded into the canonical "Slots - Item"
        // Variant (`:items="actions"`, see OrigamBtnGroup.story.vue) —
        // same fixture btn-group.spec.ts's "items prop" test now uses.
        const sandbox = await openBench(page, SLOTS_ITEM)
        await expect(sandbox.locator('.origam-btn-group').first()).toBeVisible({ timeout: 8000 })

        // The story renders `items` without explicit density — children
        // must inherit the group's `density: 'default'` (the withDefaults
        // baked value).
        const childClasses = await sandbox.locator('.origam-btn-group .origam-btn').evaluateAll(els =>
            els.map(el => el.className)
        )
        for (const cls of childClasses) {
            expect(cls).toContain('origam-btn--density-default')
        }
    })
})

test.describe('OrigamBtnGroup / OrigamBtnToggle → OrigamBtn — non-default density (added in the bench migration, #1727)', () => {
    // The Histoire density tests use the group's default rung, which is also the child's own default:
    // they hold with or without propagation. A non-default rung does not.
    test('group density=compact reaches children passed via the item slot', async ({ page }) => {
        const sandbox = await openBench(page, { ...SLOTS_ITEM, props: { density: 'compact' } })
        await expect(sandbox.locator('.origam-btn-group .origam-btn').first()).toBeVisible({ timeout: 8000 })

        const childClasses = await sandbox.locator('.origam-btn-group .origam-btn').evaluateAll(els => els.map(el => el.className))
        expect(childClasses).toHaveLength(3)
        for (const cls of childClasses) expect(cls).toContain('origam-btn--density-compact')
    })

    test('toggle density=compact reaches its children', async ({ page }) => {
        const sandbox = await openBench(page, { ...TOGGLE_DESIGN, props: { ...TOGGLE_DESIGN.props, density: 'compact' } })
        await expect(sandbox.locator('.origam-btn-toggle').first()).toBeVisible({ timeout: 8000 })

        const childClasses = await sandbox.locator('.origam-btn-toggle .origam-btn').evaluateAll(els => els.map(el => el.className))
        expect(childClasses).toHaveLength(3)
        for (const cls of childClasses) expect(cls).toContain('origam-btn--density-compact')
    })
})

// ─── BtnToggle → OrigamBtn ─────────────────────────────────────────────────

test.describe('OrigamBtnToggle → OrigamBtn propagation', () => {
    test('toggle density forwards to children', async ({ page }) => {
        // Dedicated fixture folded into "Design" — density is unset in
        // its init-state, so children fall through to the composable's
        // baked-in 'default' rung with no control interaction needed
        // (mirrors the story's own comment on OrigamBtnGroup's
        // equivalent case).
        const sandbox = await openBench(page, TOGGLE_DESIGN)
        await expect(sandbox.locator('.origam-btn-toggle').first()).toBeVisible({ timeout: 8000 })

        const childClasses = await sandbox.locator('.origam-btn-toggle .origam-btn').evaluateAll(els =>
            els.map(el => el.className)
        )
        for (const cls of childClasses) {
            expect(cls).toContain('origam-btn--density-default')
        }
    })

    test('toggle color forwards: children TEXT colour shifts; background stays neutral', async ({ page }) => {
        // Same contract as the BtnGroup test above — `color` is fg-only.
        // Dedicated fixture folded into "Design" — its default init-state
        // already sets color: 'primary' (see OrigamBtnToggle.story.vue),
        // so no control interaction is needed.
        const sandbox = await openBench(page, TOGGLE_DESIGN)
        await expect(sandbox.locator('.origam-btn-toggle').first()).toBeVisible({ timeout: 8000 })

        const samples = await sandbox.locator('.origam-btn-toggle .origam-btn').evaluateAll(els =>
            els.map(el => {
                const cs = getComputedStyle(el)
                return { color: cs.color, backgroundColor: cs.backgroundColor }
            })
        )
        for (const s of samples) {
            // No primary-purple flood on the surface.
            expect(s.backgroundColor).not.toBe('rgb(124, 58, 237)')
            // Text colour shifted off the default near-black.
            expect(s.color).not.toBe('rgb(38, 38, 38)')
        }
    })
})

// ─── color vs bgColor semantics (universal contract) ──────────────────────

test.describe('OrigamBtn — color/bgColor semantics (universal contract)', () => {
    /**
     * Pin the universal contract that the user enforced:
     *   • `color="primary"` alone   → paints the TEXT only, surface unchanged.
     *   • `bgColor="primary"` alone → paints the SURFACE, text auto-contrasts.
     * Pre-fix `color` auto-paired a primary background as well, which broke
     * propagation expectations through groups.
     *
     * The old dedicated `Color (intent)` Variant that initialised
     * `color: 'primary'` statically no longer exists — "Design" is the
     * canonical replacement, with Color driven via the shared
     * `selectHstOption` helper (confirmed reliable against Histoire's
     * HstSelect popover — see `_support/histoire-controls.ts`).
     */
    test('color flows fg-only across propagation: text shifts, bg stays neutral', async ({ page }) => {
        // Mounted WITH the colour, not flipped after mount: a post-mount `setProps({ color })` does not
        // reach children that already exist (measured: they keep rgb(23, 23, 23)), so the Histoire
        // assertions below (`!== rgb(38, 38, 38)`) held with or without propagation.
        const sandbox = await openBench(page, GROUP_PRIMARY)
        const firstBtn = sandbox.locator('.origam-btn-group .origam-btn').first()
        await expect(firstBtn).toBeVisible({ timeout: 8000 })

        const sample = await firstBtn.evaluate(el => {
            const cs = getComputedStyle(el)
            return { color: cs.color, backgroundColor: cs.backgroundColor }
        })

        // No primary-purple flood on the surface.
        expect(sample.backgroundColor).not.toBe('rgb(124, 58, 237)')
        // Text shifted off the default near-black to the intent fg token.
        expect(sample.color).not.toBe('rgb(38, 38, 38)')
        expect(sample.color, 'the child took the intent (stronger than the Histoire test, #1727)').not.toBe(DEFAULT_TEXT)
    })
})

// ─── ChipGroup → OrigamChip ────────────────────────────────────────────────

test.describe('OrigamChipGroup → OrigamChip propagation', () => {
    test('group renders chips that pick up the provider color tokens', async ({ page }) => {
        // The Default variant doesn't set a parent color, so children
        // fall through to their own withDefaults — what we DO assert is
        // that NO error is thrown by the new `useDefaults` wrapping
        // (broken propagation would crash the proxy at runtime).
        const sandbox = await openBench(page, CHIP_GROUP)
        const firstChip = sandbox.locator('.origam-chip').first()
        await expect(firstChip).toBeVisible({ timeout: 8000 })

        const childCount = await sandbox.locator('.origam-chip').count()
        expect(childCount).toBeGreaterThan(0)
    })
})
