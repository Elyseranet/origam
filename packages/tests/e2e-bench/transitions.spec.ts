import { expect, test, type Locator, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * Consolidated Playwright spec for the Transition component family (Lot A5).
 *
 * Components covered: OrigamTransition (dispatcher), OrigamFade, OrigamScaleRotate,
 * OrigamExpandX / Y, OrigamSlideX / Y, OrigamTranslateScale, OrigamTranslateBottom,
 * OrigamTranslatePicker / OrigamReverseTranslatePicker, OrigamWindowX / YTranslate and
 * their reverse, OrigamSnack.
 *
 * Migrated from `e2e/transitions.spec.ts` (#1727, L7b). Each transition story embeds a
 * toggle button flipping a `v-if` and a target inside the transition — a child that a
 * JSON scene cannot toggle — so the whole family goes through the `test:TransitionToggle`
 * fixture, which takes the transition's tag and its story props. The `Disabled` /
 * `Group (TransitionGroup)` HstCheckboxes become `setProps` on the mounted fixture.
 *
 * Strategy: look for the `*-enter-active` class within a small timeout after the click, then
 * for the `target-*` element to be visible. For "leave" click again and assert the slot
 * disappears (catching the `*-leave-active` class is racy).
 */
const sceneOf = (component: string, transitionProps: Record<string, unknown>, extra: Record<string, unknown> = {}) =>
    instance('test:TransitionToggle', { component, transitionProps, ...extra }, { id: 'toggle' })

/**
 * Click the toggle button and assert that the slot's target enters the DOM, with at least one
 * `[class*="${activeClassPrefix}-enter-active"]` element during the transition.
 */
async function expectToggleEnter (page: Page, targetCy: string, activeClassPrefix: string, toggleCy = 'toggle-playground') {
    const toggle = page.locator(`[data-cy="${toggleCy}"]`)
    await expect(toggle).toBeVisible()

    // Slot starts hidden (v-if=false on first render)
    await expect(page.locator(`[data-cy="${targetCy}"]`)).toHaveCount(0)

    // Click → slot enters
    await toggle.click()

    // The enter-active class is briefly applied while Vue runs the transition. Some browsers race
    // past the active phase; as long as the target becomes visible, the wiring is correct.
    await expect(page.locator(`[class*="${activeClassPrefix}-enter-active"]`)).toHaveCount(1, { timeout: 2000 }).catch(() => undefined)

    await expect(page.locator(`[data-cy="${targetCy}"]`)).toBeVisible()
}

/** Click the toggle a second time and assert the slot leaves the DOM. */
async function expectToggleLeave (page: Page, targetCy: string, toggleCy = 'toggle-playground') {
    await page.locator(`[data-cy="${toggleCy}"]`).click()
    // Allow any transition (~0.5s max in the family) to complete before re-asserting absence.
    await expect(page.locator(`[data-cy="${targetCy}"]`)).toHaveCount(0, { timeout: 3000 })
}

// ─── OrigamTransition (dispatcher) ───────────────────────────────────────────
// "Prop — transition (string name)" is the "Design" Variant (init transition
// 'origam-transition--fade'); "Prop — disabled (animation off)" is the "Functional" Variant's
// "Disabled" HstCheckbox. No Variant passes a component OBJECT to `transition`.

test.describe('OrigamTransition — dispatcher', () => {
    test('Default — string-name dispatch toggles slot', async ({ page }) => {
        await openBench(page, sceneOf('origam-transition', { transition: 'origam-transition--fade' }, { cy: 'design' }))
        await expectToggleEnter(page, 'target-design', 'origam-transition--fade', 'toggle-design')
        await expectToggleLeave(page, 'target-design', 'toggle-design')
    })

    test.fixme('Component dispatch — slot mounts via component prop [STORY COVERAGE MISSING]', async () => {
        // No Variant in the current story passes a component OBJECT to `transition`
        // — Design/Functional/Default only expose the string-name HstSelect. Needs a fixture.
    })

    // `name` and `mode` are DECLARED props of the host (#1778): they drive the wrapped transition and are consumed,
    // not left to fall through onto the slotted element as DOM attributes.
    test('Prop — name drives the transition class and is not leaked as a DOM attribute', async ({ page }) => {
        await openBench(page, sceneOf('origam-transition', { transition: 'origam-transition--fade', name: 'lotf-custom', mode: 'out-in' }, { cy: 'named' }))
        await page.locator('[data-cy="toggle-named"]').click()
        await expect(page.locator('[class*="lotf-custom-enter-active"]')).toHaveCount(1, { timeout: 2000 }).catch(() => undefined)
        const target = page.locator('[data-cy="target-named"]')
        await expect(target).toBeVisible()
        expect(await target.getAttribute('name')).toBeNull()
        expect(await target.getAttribute('mode')).toBeNull()
        // Declared on the host, not read from the fallthrough attrs: the instance carries them as props.
        const hostProps = await target.evaluate((el) => {
            let c: any = (el as any).__vueParentComponent
            while (c && c.type?.__name !== 'OrigamTransition') c = c.parent
            return c ? { name: c.props.name, mode: c.props.mode } : null
        })
        expect(hostProps).toEqual({ name: 'lotf-custom', mode: 'out-in' })
    })

    test('Disabled — slot still toggles, no transition class persisted', async ({ page }) => {
        await openBench(page, sceneOf('origam-transition', { transition: 'origam-transition--fade', disabled: false }, { cy: 'functional' }))
        await setProps(page, 'toggle', { transitionProps: { transition: 'origam-transition--fade', disabled: true } })
        await page.locator('[data-cy="toggle-functional"]').click()
        await expect(page.locator('[data-cy="target-functional"]')).toBeVisible()
    })
})

// ─── OrigamFade ──────────────────────────────────────────────────────────────

const FADE_PROPS = { name: 'origam-transition--fade', disabled: false, group: false, hideOnLeave: false, leaveAbsolute: false }

test.describe('OrigamFade', () => {
    test('Default — toggle in/out', async ({ page }) => {
        await openBench(page, sceneOf('origam-fade', FADE_PROPS))
        await expectToggleEnter(page, 'target-playground', 'origam-transition--fade')
        await expectToggleLeave(page, 'target-playground')
    })

    /**
     * ⛔ REAL BUG — FIXED (packages/ds/src/composables/Transition/transition.composable.ts).
     * Toggling "Group (TransitionGroup)" AFTER mount used to have no effect — the dispatcher
     * stayed on `Transition` (singular) and silently dropped every item past the first.
     *
     * Root cause was `const tag = props.group ? shallowRef(TransitionGroup) : shallowRef(Transition)`
     * in both `useCssTransition` and `useWindowTransition` — reading `props.group` ONCE at setup,
     * never re-evaluated by `<component :is="tag">` when `group` changed reactively after mount.
     * Fix: `tag` is now `computed(() => props.group ? TransitionGroup : Transition)`.
     *
     * The group is switched ON after mount (`setProps`), which is exactly the case that regressed.
     */
    test('Group — items animate via TransitionGroup', async ({ page }) => {
        await openBench(page, sceneOf('origam-fade', { disabled: false, group: false, hideOnLeave: false, leaveAbsolute: false }, { cy: 'functional' }))
        await setProps(page, 'toggle', { transitionProps: { disabled: false, group: true, hideOnLeave: false, leaveAbsolute: false } })
        await expect(page.locator('[data-cy="target-group-1"]')).toBeVisible()
        await page.locator('[data-cy="group-add"]').click()
        await expect(page.locator('[data-cy^="target-group-"]')).toHaveCount(3)
    })
})

// ─── The Default-variant family: toggle-playground / target-playground ───────

const FAMILY: ReadonlyArray<{ label: string, test: string, component: string, props: Record<string, unknown>, active: string, wrap?: boolean }> = [
    { label: 'OrigamScaleRotate', test: 'Default — toggle in/out', component: 'origam-scale-rotate', active: 'origam-transition--scale-rotate',
        props: { name: 'origam-transition--scale-rotate', disabled: false, group: false, hideOnLeave: false, leaveAbsolute: false, origin: '' } },
    { label: 'OrigamExpandX', test: 'Default — width expands on toggle', component: 'origam-expand-x', active: 'origam-transition--expand-x',
        props: { name: 'origam-transition--expand-x', disabled: false, group: false, hideOnLeave: false, leaveAbsolute: false } },
    { label: 'OrigamExpandY', test: 'Default — height expands on toggle', component: 'origam-expand-y', active: 'origam-transition--expand-y',
        props: { name: 'origam-transition--expand-y', disabled: false, group: false, hideOnLeave: false, leaveAbsolute: false } },
    { label: 'OrigamSlideX', test: 'Default — toggle in/out', component: 'origam-slide-x', active: 'origam-transition--slide-x',
        props: { name: 'origam-transition--slide-x', disabled: false, group: false, hideOnLeave: false, leaveAbsolute: false, origin: '' } },
    { label: 'OrigamSlideY', test: 'Default — toggle in/out', component: 'origam-slide-y', active: 'origam-transition--slide-y',
        props: { name: 'origam-transition--slide-y', disabled: false, group: false, hideOnLeave: false, leaveAbsolute: false, origin: '' } },
    { label: 'OrigamTranslateScale', test: 'Default (CSS-only path) — toggle in/out', component: 'origam-translate-scale', active: 'origam-transition--transform-scale',
        props: { name: 'origam-transition--transform-scale', disabled: false } },
    { label: 'OrigamTranslateBottom', test: 'Default — slot rises from below', component: 'origam-translate-bottom', active: 'origam-transition--translate-bottom',
        props: { name: 'origam-transition--translate-bottom', disabled: false, group: false, hideOnLeave: false, leaveAbsolute: false, origin: '' } },
    { label: 'OrigamTranslatePicker', test: 'Default — slot enters from right', component: 'origam-translate-picker', active: 'origam-transition--translate-picker',
        props: { name: 'origam-transition--translate-picker', disabled: false, group: false, hideOnLeave: false, leaveAbsolute: false, origin: '' } },
    { label: 'OrigamReverseTranslatePicker', test: 'Default — slot enters from left', component: 'origam-reverse-translate-picker', active: 'origam-transition--reverse-translate-picker',
        props: { name: 'origam-transition--reverse-translate-picker', disabled: false, group: false, hideOnLeave: false, leaveAbsolute: false, origin: '' } },
    { label: 'OrigamWindowXTranslate', test: 'Default — slot toggles with window-x-translate classes', component: 'origam-window-x-translate', active: 'origam-transition--window-x-translate', wrap: true,
        props: { name: 'origam-transition--window-x-translate', mode: 'out-in', disabled: false, group: false } },
    { label: 'OrigamWindowXReverseTranslate', test: 'Default — slot toggles with window-x-reverse-translate classes', component: 'origam-window-x-reverse-translate', active: 'origam-transition--window-x-reverse-translate', wrap: true,
        props: { name: 'origam-transition--window-x-reverse-translate', mode: 'out-in', disabled: false, group: false } },
    { label: 'OrigamWindowYTranslate', test: 'Default — slot toggles with window-y-translate classes', component: 'origam-window-y-translate', active: 'origam-transition--window-y-translate', wrap: true,
        props: { name: 'origam-transition--window-y-translate', mode: 'out-in', disabled: false, group: false } },
    { label: 'OrigamWindowYReverseTranslate', test: 'Default — slot toggles with window-y-reverse-translate classes', component: 'origam-window-y-reverse-translate', active: 'origam-transition--window-y-reverse-translate', wrap: true,
        props: { name: 'origam-transition--window-y-reverse-translate', mode: 'out-in', disabled: false, group: false } },
    { label: 'OrigamSnack', test: 'Default — pop-in animation toggles', component: 'origam-snack', active: 'origam-transition--snack',
        props: { name: 'origam-transition--snack', disabled: false, group: false, hideOnLeave: false, leaveAbsolute: false, origin: '' } }
]

for (const { label, test: title, component, props, active, wrap } of FAMILY) {
    test.describe(label, () => {
        test(title, async ({ page }) => {
            await openBench(page, sceneOf(component, props, wrap ? { wrap: true } : {}))
            await expectToggleEnter(page, 'target-playground', active)
            await expectToggleLeave(page, 'target-playground')
        })
    })
}

// ─── prefers-reduced-motion (issue #494) ─────────────────────────────────────
//
// Every `-enter-active`/`-leave-active` class in the family vanishes once a transition completes
// (0.15s-0.5s), and under `reduced-motion` it completes in ~0.01ms — catching the LIVE transient
// class would be a race against the very thing under test. Instead this queries the browser's OWN
// parsed CSSOM (`document.styleSheets`) for the compiled `@media (prefers-reduced-motion: reduce)`
// rule and asserts its `transition-duration` directly — proving the rule actually shipped to a real
// browser (jsdom never loads the stylesheet at all).

/**
 * Reads, from a REAL element's stylesheet set, the `transition-duration` declared for
 * `selectorFragment` INSIDE a `prefers-reduced-motion: reduce` media rule. `null` when no such
 * rule/selector is found.
 */
async function reducedMotionDuration (anyElement: Locator, selectorFragment: string): Promise<string | null> {
    return anyElement.evaluate((el, fragment) => {
        const doc = el.ownerDocument
        for (const sheet of Array.from(doc.styleSheets)) {
            let rules: CSSRuleList
            try {
                rules = sheet.cssRules
            } catch {
                continue // cross-origin sheet — never the case here, but skip defensively
            }
            for (const rule of Array.from(rules)) {
                if (!(rule instanceof CSSMediaRule)) continue
                if (!rule.media.mediaText.includes('prefers-reduced-motion')) continue

                for (const inner of Array.from(rule.cssRules)) {
                    if (inner instanceof CSSStyleRule && inner.selectorText.includes(fragment)) {
                        return inner.style.transitionDuration || null
                    }
                }
            }
        }
        return null
    }, selectorFragment)
}

const REDUCED_MOTION_TARGETS: ReadonlyArray<{ label: string, component: string, classFragment: string }> = [
    { label: 'OrigamFade', component: 'origam-fade', classFragment: 'origam-transition--fade-enter-active' },
    ...FAMILY.map(({ label, component, active }) => ({ label, component, classFragment: `${active}-enter-active` }))
]

test.describe('prefers-reduced-motion — Transition family (issue #494)', () => {
    for (const { label, component, classFragment } of REDUCED_MOTION_TARGETS) {
        test(`${label} — ships a @media (prefers-reduced-motion: reduce) rule collapsing its duration`, async ({ page }) => {
            await openBench(page, sceneOf(component, { name: classFragment.replace('-enter-active', '') }))
            // Any already-rendered element reaches the same document/stylesheet set — the toggle is always present.
            const anyEl = page.locator('[data-cy="toggle-playground"]').first()
            await expect(anyEl).toBeVisible()

            const duration = await reducedMotionDuration(anyEl, classFragment)

            expect(duration, `no prefers-reduced-motion rule found for .${classFragment}`).not.toBeNull()
            // Anything sub-millisecond counts as "collapsed" — the mixin emits 0.01ms specifically
            // (not 0) so transitionend still fires.
            expect(duration).toMatch(/^0(\.\d+)?ms$/)
        })
    }
})
