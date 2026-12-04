import { expect, test, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * Regression spec — parent → children prop propagation for 6 group
 * parent-child component pairs.
 *
 * Contract: parent `provideDefaults({ 'origam-{child}': { density, color, … } })`
 * + child `useDefaults(props)` → children receive the parent's visual-token props
 * as DEFAULTS; per-child explicit props still win.
 *
 * For each pair we verify either:
 *  a) a density class lands on every child (class-based assertion — robust across
 *     all themes/tokens), or
 *  b) the child's computed color differs from the raw default neutral when a color
 *     intent is propagated.
 *
 * Migrated from `e2e/group-propagation.spec.ts` (#1727, L7b): the `Design`
 * Variant of each of the six stories is a scene (items copied from the stories),
 * and the `Size` / `Density` / `Color` HstSelects become `setProps` on the
 * mounted parent. The Histoire spec carried an `@audit-variant-titles:exempt`
 * block for navigating six stories from one file; with scenes there is no Variant
 * title to resolve any more, so the exemption goes with it.
 */
const child = (componentName: string, props: Record<string, unknown>, id: string, extra: Record<string, unknown> = {}) =>
    instance(componentName, props, { id, ...extra })

const PEOPLE = [
    { text: 'AP', bgColor: 'primary' },
    { text: 'JC', bgColor: 'secondary' },
    { text: 'MS', bgColor: 'success' },
    { text: 'KL', bgColor: 'warning' },
    { text: 'RT', bgColor: 'danger' },
    { text: 'NB', bgColor: 'info' },
    { text: 'OT', bgColor: 'neutral' }
]

const SCENES = {
    avatarGroup: () => instance('OrigamAvatarGroup', { items: PEOPLE, max: 4, bgColor: 'primary', direction: 'horizontal' }, { id: 'parent' }),
    breadcrumb: () => instance('OrigamBreadcrumb', {
        density: 'default', border: false, divider: '/',
        items: [{ title: 'Home', href: '/' }, { title: 'Section', href: '/section' }, { title: 'Current' }]
    }, { id: 'parent' }),
    bottomNav: () => instance('html:div', { style: 'position: relative; width: 100%; height: 80px; overflow: hidden' }, {
        id: 'shell',
        children: {
            default: [instance('OrigamBottomNav', {
                modelValue: true, bgColor: 'primary',
                items: [
                    { text: 'Home', prependIcon: 'mdi:mdi-home', value: 'home' },
                    { text: 'Search', prependIcon: 'mdi:mdi-magnify', value: 'search' },
                    { text: 'Profile', prependIcon: 'mdi:mdi-account', value: 'profile' }
                ]
            }, { id: 'parent' })]
        }
    }),
    list: () => instance('OrigamList', { density: 'default', lines: 'one' }, {
        id: 'parent',
        children: {
            default: [
                child('OrigamListItem', { title: 'Item one' }, 'li-1'),
                child('OrigamListItem', { title: 'Item two', subtitle: 'With subtitle' }, 'li-2'),
                child('OrigamListItem', { title: 'Item three', prependIcon: 'mdi:mdi-star' }, 'li-3')
            ]
        }
    }),
    expansion: () => instance('OrigamExpansionPanels', { border: false, flat: false, expandIcon: 'mdi:mdi-chevron-down', collapseIcon: 'mdi:mdi-chevron-up', hideActions: false }, {
        id: 'parent',
        children: {
            default: [1, 2, 3].map(n => child('OrigamExpansionPanel', { title: `Panel ${n}`, content: `Content for panel ${n}` }, `panel-${n}`))
        }
    }),
    selection: () => instance('OrigamSelectionControlGroup', {
        modelValue: [], type: 'checkbox', color: 'primary', density: 'default',
        trueIcon: 'mdi:mdi-checkbox-marked-outline', falseIcon: 'mdi:mdi-checkbox-blank-outline', inline: false, ripple: true
    }, {
        id: 'parent',
        children: {
            default: [['a', 'Option A'], ['b', 'Option B'], ['c', 'Option C']].map(([value, label]) => child('OrigamSelectionControl', { value, label }, `sc-${value}`))
        }
    })
}

const classesOf = (page: Page, selector: string) => page.locator(selector).evaluateAll(els => els.map(el => el.className))

// ─── 1. OrigamAvatarGroup → OrigamAvatar ──────────────────────────────────

test.describe('OrigamAvatarGroup → OrigamAvatar propagation', () => {
    test('forwarded size class lands on every child avatar (Forwarded props)', async ({ page }) => {
        // "Design" sets `size` via the Size control; after propagation each child
        // carries the parent's size class — the EXACT one, not just any size class
        // (the Histoire version matched `origam-avatar--size-` and so passed on the
        // `default` size too). The group is mounted WITH its size, then changed:
        // Histoire always bound the control (`:size="state.size"`, undefined at
        // first), a scene that omits the key and sets it later is a different case.
        await openBench(page, instance('OrigamAvatarGroup', { items: PEOPLE, max: 4, bgColor: 'primary', direction: 'horizontal', size: 'small' }, { id: 'parent' }))
        await expect(page.locator('.origam-avatar-group').first()).toBeVisible()

        await expect(page.locator('.origam-avatar-group .origam-avatar').first()).toBeVisible()
        expect((await classesOf(page, '.origam-avatar-group .origam-avatar')).length).toBeGreaterThan(0)
        for (const cls of await classesOf(page, '.origam-avatar-group .origam-avatar')) expect(cls).toContain('origam-avatar--size-small')

        await setProps(page, 'parent', { size: 'large' })
        await expect.poll(async () => (await classesOf(page, '.origam-avatar-group .origam-avatar')).every(c => c.includes('origam-avatar--size-large'))).toBe(true)
    })

    test('children render without errors in Default variant', async ({ page }) => {
        // Smoke-test: group renders without crashing after useDefaults wiring.
        await openBench(page, instance('OrigamAvatarGroup', { items: PEOPLE, max: 4, direction: 'horizontal', expandOnHover: false, expandOnClick: false, bgColor: 'primary' }, { id: 'parent' }))
        await expect(page.locator('.origam-avatar-group').first()).toBeVisible()
        await expect(page.locator('.origam-avatar-group .origam-avatar').first()).toBeVisible()
    })
})

// ─── 2. OrigamBreadcrumb → OrigamBreadcrumbItem ───────────────────────────

test.describe('OrigamBreadcrumb → OrigamBreadcrumbItem propagation', () => {
    test('density class lands on breadcrumb items (Density)', async ({ page }) => {
        // "Design" init-state already pins density: 'default' — no control change needed.
        await openBench(page, SCENES.breadcrumb())
        await expect(page.locator('.origam-breadcrumb').first()).toBeVisible()

        const items = page.locator('.origam-breadcrumb-item')
        await expect(items.first()).toBeVisible()
        const childClasses = await classesOf(page, '.origam-breadcrumb-item')
        expect(childClasses.length).toBeGreaterThan(0)
        for (const cls of childClasses) {
            expect(cls).toMatch(/origam-breadcrumb-item--density-(default|compact|comfortable)/)
        }
    })

    test('default variant renders items without errors', async ({ page }) => {
        await openBench(page, SCENES.breadcrumb())
        await expect(page.locator('.origam-breadcrumb').first()).toBeVisible()
        await expect(page.locator('.origam-breadcrumb-item').first()).toBeVisible()
    })
})

// ─── 3. OrigamBottomNav → OrigamBtn ───────────────────────────────────────

test.describe('OrigamBottomNav → OrigamBtn propagation', () => {
    test('density class lands on btn children (Density)', async ({ page }) => {
        // "Design" leaves density undefined by default — drive it explicitly. The exact
        // class is asserted (the Histoire regex accepted `default` too), on a nav
        // mounted WITH its density and then changed (see the AvatarGroup case).
        const nav = SCENES.bottomNav()
        nav.children!.default[0].props.density = 'compact'
        await openBench(page, nav)
        await expect(page.locator('.origam-bottom-nav').first()).toBeVisible()

        await expect(page.locator('.origam-bottom-nav .origam-btn').first()).toBeVisible()
        expect((await classesOf(page, '.origam-bottom-nav .origam-btn')).length).toBeGreaterThan(0)
        for (const cls of await classesOf(page, '.origam-bottom-nav .origam-btn')) expect(cls).toContain('origam-btn--density-compact')

        await setProps(page, 'parent', { density: 'comfortable' })
        await expect.poll(async () => (await classesOf(page, '.origam-bottom-nav .origam-btn')).every(c => c.includes('origam-btn--density-comfortable'))).toBe(true)
    })

    test('color propagation: btn children TEXT colour follows the intent', async ({ page }) => {
        // Per the universal contract — `color` is fg-only, never paints the surface.
        // We assert the text colour shifts off the default near-black; the background
        // stays neutral.
        await openBench(page, SCENES.bottomNav())
        await setProps(page, 'parent', { color: 'primary' })
        await expect(page.locator('.origam-bottom-nav').first()).toBeVisible()

        const sample = () => page.locator('.origam-bottom-nav .origam-btn').evaluateAll(els =>
            els.map(el => {
                const cs = getComputedStyle(el)
                return { color: cs.color, backgroundColor: cs.backgroundColor }
            })
        )
        await expect.poll(async () => (await sample()).every(s => s.color !== 'rgb(38, 38, 38)')).toBe(true)
        const samples = await sample()
        expect(samples.length).toBeGreaterThan(0)
        for (const s of samples) {
            // Surface stays neutral — primary intent must NOT have flooded it.
            expect(s.backgroundColor).not.toBe('rgb(124, 58, 237)')
            // Text shifted to the intent's foreground token.
            expect(s.color).not.toBe('rgb(38, 38, 38)')
        }
    })
})

// ─── 4. OrigamList → OrigamListItem ───────────────────────────────────────

test.describe('OrigamList → OrigamListItem propagation', () => {
    test('density class lands on list items (Density)', async ({ page }) => {
        await openBench(page, SCENES.list())
        await expect(page.locator('.origam-list').first()).toBeVisible()

        await expect(page.locator('.origam-list-item').first()).toBeVisible()
        const childClasses = await classesOf(page, '.origam-list-item')
        expect(childClasses.length).toBeGreaterThan(0)
        for (const cls of childClasses) {
            // Propagation contract: any density modifier class lands on items.
            expect(cls).toMatch(/origam-list-item--density-(default|compact|comfortable)/)
        }
    })

    test('default variant renders list items without errors', async ({ page }) => {
        await openBench(page, SCENES.list())
        await expect(page.locator('.origam-list').first()).toBeVisible()
        await expect(page.locator('.origam-list-item').first()).toBeVisible()
    })
})

// ─── 5. OrigamExpansionPanels → OrigamExpansionPanel ─────────────────────

test.describe('OrigamExpansionPanels → OrigamExpansionPanel propagation', () => {
    test('density class lands on panels (Density)', async ({ page }) => {
        // "Design" leaves density undefined by default — drive it explicitly.
        await openBench(page, SCENES.expansion())
        await setProps(page, 'parent', { density: 'compact' })
        await expect(page.locator('.origam-expansion-panels').first()).toBeVisible()

        await expect(page.locator('.origam-expansion-panel').first()).toBeVisible()
        await expect.poll(async () => (await classesOf(page, '.origam-expansion-panel')).every(c => /origam-expansion-panel--density-compact/.test(c))).toBe(true)
        expect((await classesOf(page, '.origam-expansion-panel')).length).toBeGreaterThan(0)
    })

    test('default variant renders panels without errors', async ({ page }) => {
        await openBench(page, SCENES.expansion())
        await expect(page.locator('.origam-expansion-panels').first()).toBeVisible()
        await expect(page.locator('.origam-expansion-panel').first()).toBeVisible()
    })
})

// ─── 6. OrigamSelectionControlGroup → OrigamSelectionControl ─────────────

test.describe('OrigamSelectionControlGroup → OrigamSelectionControl propagation', () => {
    test('density class lands on controls (Density)', async ({ page }) => {
        await openBench(page, SCENES.selection())
        await expect(page.locator('.origam-selection-control-group').first()).toBeVisible()

        await expect(page.locator('.origam-selection-control').first()).toBeVisible()
        const childClasses = await classesOf(page, '.origam-selection-control')
        expect(childClasses.length).toBeGreaterThan(0)
        for (const cls of childClasses) {
            // Propagation contract: any density modifier class lands on controls.
            expect(cls).toMatch(/origam-selection-control--density-(default|compact|comfortable)/)
        }
    })

    test('default variant renders controls without errors', async ({ page }) => {
        await openBench(page, SCENES.selection())
        await expect(page.locator('.origam-selection-control-group').first()).toBeVisible()
        await expect(page.locator('.origam-selection-control').first()).toBeVisible()
    })
})
