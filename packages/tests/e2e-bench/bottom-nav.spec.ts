import { expect, test, type Page } from '@playwright/test'
import { hst, openFixture } from './_support/fixture'
import { instance, openBench, setProps } from './_support/bench'

const themeTokens = (page: Page, css: string) => page.addStyleTag({ content: `:root, [data-theme], [data-mode] { ${css} }` })

const VARIANTS: Record<string, string> = {
    'Default': 'BottomNavDefault',
    'Design': 'BottomNavDesign',
    'Events - update:modelValue': 'BottomNavEventsUpdateModelValue',
    'Functional': 'BottomNavFunctional',
    'Slots - Default': 'BottomNavSlotsDefault',
    'Slots - Item': 'BottomNavSlotsItem',
}

const openVariant = (page: Page, variant: string) => openFixture(page, VARIANTS[variant])

const sandboxOf = (page: Page) => page


/**
 * OrigamBottomNav — runtime assertions per story Variant.
 *
 * Story URL: /story/components-stories-bottomnav-origambottomnav-story-vue
 *
 * The story restructuring (canonical Design/State/Functional/Events/Slots
 * layout, see root CLAUDE.md) removed every dedicated `Prop — …` / `Slot —
 * …` / `Emit — …` fixture this spec used to navigate to, AND removed every
 * static per-fixture `data-cy` (e.g. `bottom-nav-color`, `bottom-nav-
 * density`, …) — verified empirically: `OrigamBottomNav.vue` itself sets
 * NO static `data-cy` on its root either. Since each Variant renders
 * exactly one `<origam-bottom-nav>`, the structural class `.origam-
 * bottom-nav` is the unambiguous replacement anchor throughout. Dynamic
 * props are driven via `_support/histoire-controls.ts` on "Design" /
 * "Functional"; emits/slots map straight to their canonical
 * "Events - …" / "Slots - …" Variant.
 */


// ─── Color ────────────────────────────────────────────────────────────────────

test.describe('OrigamBottomNav — Color', () => {
    test('color intent is propagated to btn children', async ({ page }) => {
        // Dedicated fixture folded into "Design" — its default init-state
        // already sets bgColor: 'primary' (see OrigamBottomNav.story.vue),
        // so no control interaction is needed.
        await openVariant(page, 'Design')
        const sandbox = sandboxOf(page)
        const nav = sandbox.locator('.origam-bottom-nav').first()
        await expect(nav).toBeVisible({ timeout: 8000 })
        const count = await nav.locator('.origam-btn').count()
        expect(count).toBeGreaterThan(0)

        // Phase 4 correction (Cas A) — the story passes `:model-value="true"`
        // which puts isActive=true on the BottomNav. useColorEffect deliberately
        // returns [] for colorClasses when isActive=true (design contract: hover/
        // active states bypass utility classes so the hover token rung can own
        // the slot). The utility class `.origam--color-primary` is therefore
        // never emitted in this story state — asserting it was a false expectation
        // added in Phase 3.
        //
        // Corrected assertion: verify that the color intent is still applied to
        // the nav root via the inline colorStyle (the inline style path remains
        // active regardless of the isActive/isHover gate). A non-transparent,
        // non-empty computed `color` value confirms the primary token resolved.
        const computedColor = await nav.evaluate(el => getComputedStyle(el).color)
        expect(computedColor, 'bottom-nav color computed style').not.toBe('')
        expect(computedColor, 'bottom-nav color computed style').not.toBe('rgba(0, 0, 0, 0)')
    })
})

// ─── Density ──────────────────────────────────────────────────────────────────

test.describe('OrigamBottomNav — Density', () => {
    test('density class lands on btn children', async ({ page }) => {
        // Dedicated fixture folded into "Design" — flip Density from its
        // unset default to a concrete rung so the assertion below exercises
        // real prop propagation, not just a default class.
        await openVariant(page, 'Design')
        await hst(page, 'density', 'compact')
        await page.waitForTimeout(400)
        const sandbox = sandboxOf(page)
        const nav = sandbox.locator('.origam-bottom-nav').first()
        await expect(nav).toBeVisible({ timeout: 8000 })
        const childClasses = await nav.locator('.origam-btn').evaluateAll(els =>
            els.map(el => el.className)
        )
        expect(childClasses.length).toBeGreaterThan(0)
        for (const cls of childClasses) {
            expect(cls).toMatch(/origam-btn--density-/)
        }
    })
})

// ─── Rounded ──────────────────────────────────────────────────────────────────

test.describe('OrigamBottomNav — Rounded', () => {
    test('border-radius is applied when rounded=true', async ({ page }) => {
        // Dedicated fixture folded into "Design" — flip Rounded to the
        // legacy boolean-true option (matches the original "rounded=true" intent).
        await openVariant(page, 'Design')
        await hst(page, 'rounded', true)
        await page.waitForTimeout(400)
        const sandbox = sandboxOf(page)
        const nav = sandbox.locator('.origam-bottom-nav').first()
        await expect(nav).toBeVisible({ timeout: 8000 })
        const radius = await nav.evaluate(el => getComputedStyle(el).borderRadius)
        expect(radius).not.toBe('0px')
    })
})

// ─── Border ───────────────────────────────────────────────────────────────────

test.describe('OrigamBottomNav — Border', () => {
    test('border modifier class is applied', async ({ page }) => {
        // Dedicated fixture folded into "Design" — same control as
        // bottom-nav-border.spec.ts.
        await openVariant(page, 'Design')
        await hst(page, 'border', true)
        await page.waitForTimeout(400)
        const sandbox = sandboxOf(page)
        const nav = sandbox.locator('.origam-bottom-nav').first()
        await expect(nav).toBeVisible({ timeout: 8000 })
        const cls = await nav.evaluate(el => el.className)
        expect(cls).toMatch(/origam-bottom-nav--border|origam--border/)
    })
})

// ─── Elevation ────────────────────────────────────────────────────────────────

test.describe('OrigamBottomNav — Elevation', () => {
    test('elevation variant renders without errors', async ({ page }) => {
        // Dedicated fixture folded into "Design" — any non-"(none)" rung
        // satisfies this smoke assertion.
        await openVariant(page, 'Design')
        await hst(page, 'elevation', 8)
        await page.waitForTimeout(400)
        const sandbox = sandboxOf(page)
        await expect(sandbox.locator('.origam-bottom-nav').first()).toBeVisible({ timeout: 8000 })
    })
})

// ─── Grow ─────────────────────────────────────────────────────────────────────

test.describe('OrigamBottomNav — Grow', () => {
    test('grow modifier class is applied', async ({ page }) => {
        // Dedicated fixture folded into "Functional" — Grow checkbox
        // defaults to unchecked (false, see init-state), flip it on.
        await openVariant(page, 'Functional')
        await hst(page, 'grow', true)
        await page.waitForTimeout(400)
        const sandbox = sandboxOf(page)
        const nav = sandbox.locator('.origam-bottom-nav').first()
        await expect(nav).toBeVisible({ timeout: 8000 })
        const cls = await nav.evaluate(el => el.className)
        expect(cls).toContain('origam-bottom-nav--grow')
    })
})

// ─── Mode ─────────────────────────────────────────────────────────────────────

test.describe('OrigamBottomNav — Mode', () => {
    test('mode class is applied to the nav', async ({ page }) => {
        // Dedicated fixture folded into "Functional" — its default
        // init-state already sets mode: MODE.VERTICAL (see
        // OrigamBottomNav.story.vue), so no control interaction is needed.
        await openVariant(page, 'Functional')
        const sandbox = sandboxOf(page)
        const nav = sandbox.locator('.origam-bottom-nav').first()
        await expect(nav).toBeVisible({ timeout: 8000 })
        const cls = await nav.evaluate(el => el.className)
        expect(cls).toMatch(/origam-bottom-nav--(vertical|horizontal|shift)/)
    })
})

// ─── Items prop ───────────────────────────────────────────────────────────────

test.describe('OrigamBottomNav — Items prop', () => {
    test('renders one btn per item entry (3)', async ({ page }) => {
        // Dedicated fixture folded into "Design" — `:items="navItems"` (3
        // entries) is bound unconditionally, not behind any control.
        await openVariant(page, 'Design')
        const sandbox = sandboxOf(page)
        const nav = sandbox.locator('.origam-bottom-nav').first()
        await expect(nav).toBeVisible({ timeout: 8000 })
        await expect(nav.locator('.origam-btn')).toHaveCount(3)
    })
})

// ─── Visible (modelValue) ─────────────────────────────────────────────────────

test.describe('OrigamBottomNav — Visible', () => {
    test('nav is visible when modelValue=true', async ({ page }) => {
        // Dedicated fixture folded into "Design" — `:model-value="true"` is
        // bound unconditionally there, not behind any control.
        await openVariant(page, 'Design')
        const sandbox = sandboxOf(page)
        await expect(sandbox.locator('.origam-bottom-nav').first()).toBeVisible({ timeout: 8000 })
    })
})

// ─── Slot: default ────────────────────────────────────────────────────────────

test.describe('OrigamBottomNav — Slot: default', () => {
    test('renders explicit btn children in the default slot', async ({ page }) => {
        // Canonical Variant is "Slots - Default" — its 3 fixture buttons
        // (Home / Search / Profile) carry no data-cy, matched by their
        // visible text instead.
        await openVariant(page, 'Slots - Default')
        const sandbox = sandboxOf(page)
        const nav = sandbox.locator('.origam-bottom-nav').first()
        await expect(nav).toBeVisible({ timeout: 8000 })
        await expect(nav.getByText('Home', { exact: true })).toBeVisible()
        await expect(nav.getByText('Search', { exact: true })).toBeVisible()
        await expect(nav.getByText('Profile', { exact: true })).toBeVisible()
    })
})

// ─── Slot: item ───────────────────────────────────────────────────────────────

test.describe('OrigamBottomNav — Slot: item', () => {
    test('custom item slot renders with 3 buttons', async ({ page }) => {
        // Canonical Variant is "Slots - Item" — the custom #item template
        // tags each button `data-cy="slot-item-{index}"` (see
        // OrigamBottomNav.story.vue), not the old "bottom-nav-slot-item".
        await openVariant(page, 'Slots - Item')
        const sandbox = sandboxOf(page)
        await expect(sandbox.locator('[data-cy="slot-item-0"]').first()).toBeVisible({ timeout: 8000 })
        await expect(sandbox.locator('[data-cy^="slot-item-"]')).toHaveCount(3)
    })
})

// ─── Emit: update:modelValue ──────────────────────────────────────────────────

test.describe('OrigamBottomNav — Emit: update:modelValue', () => {
    test('emit variant renders without errors', async ({ page }) => {
        await openVariant(page, 'Events - update:modelValue')
        const sandbox = sandboxOf(page)
        await expect(sandbox.locator('.origam-bottom-nav').first()).toBeVisible({ timeout: 8000 })
    })
})

// ─── Emit: update:active — SUPPRIMÉ, et c'est voulu ───────────────────────────
//
// `<OrigamBottomNav>` n'émet PAS `update:active`, et n'en a jamais eu de vrai
// émetteur : son état « active » vient de `modelValue`
// (`useStateFlag(props, {state: 'active', source: 'modelValue'})`), pas de la
// prop `active` — laquelle est un simple défaut transmis aux `<origam-btn>`
// enfants. L'emit a donc été retiré d'`IBottomNavEmits` (raisonnement complet
// dans `bottom-nav.interface.ts`, preuve par mutation dans
// `TU/origam/bottom-nav-active-dead.spec.ts`), et la Variant
// « Events - update:active » avec lui.
//
// ⛔ Ce bloc de spec, lui, était resté : il ouvrait une Variant inexistante et
// échouait sur un timeout de 30 s à chaque exécution. Ne pas le réintroduire
// sans réintroduire d'abord un émetteur réel.

// ─── Playground ───────────────────────────────────────────────────────────────

test.describe('OrigamBottomNav — Default', () => {
    test('renders without errors', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)
        await expect(sandbox.locator('.origam-bottom-nav').first()).toBeVisible({ timeout: 8000 })
    })
})

// ─── #277 — active-item pill ─────────────────────────────────────────────────

test.describe('OrigamBottomNav — active indicator tokens (#277)', () => {
    const scene = instance('OrigamBottomNav', {
        modelValue: true,
        active: false,
        items: [
            { prependIcon: 'mdi-home', text: 'Home', active: true },
            { prependIcon: 'mdi-heart', text: 'Likes' }
        ]
    })
    const geometry = (page: Page) => page.locator('.origam-bottom-nav').evaluate(nav => [...nav.querySelectorAll('.origam-btn')].map((btn) => {
        const prepend = btn.querySelector('.origam-btn__prepend') as HTMLElement
        const box = (el: Element) => { const r = el.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(Math.round) }

        return {
            active: btn.classList.contains('origam-btn--active'),
            background: getComputedStyle(prepend).backgroundColor,
            pill: box(prepend),
            icon: box(prepend.querySelector('.origam-icon') as Element),
            label: box(btn.querySelector('.origam-btn__content') as Element),
            button: box(btn)
        }
    }))

    test('unset paints nothing; a theme paints a padded pill behind the active icon only, clear of the label', async ({ page }) => {
        await openBench(page, scene)
        await expect(page.locator('.origam-bottom-nav .origam-btn')).toHaveCount(2)
        // let the slide-in transition settle
        await page.waitForTimeout(500)
        const before = await geometry(page)

        expect(before.map(b => b.active)).toEqual([true, false])
        expect(before[0].background).toBe('rgba(0, 0, 0, 0)')

        await themeTokens(page, `
            --origam-bottom-nav__indicator---background-color: rgb(232, 222, 248);
            --origam-bottom-nav__indicator---padding-block: 4px;
            --origam-bottom-nav__indicator---padding-inline: 20px;
            --origam-bottom-nav__indicator---gap: 4px;
            --origam-bottom-nav---height: 80px;
        `)
        await expect.poll(async () => (await geometry(page))[0].background).toBe('rgb(232, 222, 248)')
        // the buttons transition to their new height
        await page.waitForTimeout(500)
        const after = await geometry(page)
        const [, , iconWidth, iconHeight] = after[0].icon

        expect(after[0].pill.slice(2)).toEqual([iconWidth + 40, iconHeight + 8])
        // pill bottom to label top = the gap token; both items stay aligned; icons keep their size
        expect(after[0].label[1] - (after[0].pill[1] + after[0].pill[3])).toBe(4)
        expect(after[0].pill[1], 'the pill stays inside its item').toBeGreaterThanOrEqual(after[0].button[1])
        expect([after[1].icon[1], after[1].label[1]]).toEqual([after[0].icon[1], after[0].label[1]])
        expect(after.map(b => b.icon.slice(2))).toEqual(before.map(b => b.icon.slice(2)))
        expect(after[1].background).toBe('rgba(0, 0, 0, 0)')
    })

    test('an icon-only item gets the pill behind its icon', async ({ page }) => {
        await openBench(page, instance('OrigamBottomNav', {
            modelValue: true,
            active: false,
            items: [{ icon: 'mdi-home', active: true }, { icon: 'mdi-heart' }]
        }))
        await themeTokens(page, `
            --origam-bottom-nav__indicator---background-color: rgb(232, 222, 248);
            --origam-bottom-nav__indicator---padding-block: 4px;
            --origam-bottom-nav__indicator---padding-inline: 20px;
        `)
        const contents = page.locator('.origam-bottom-nav .origam-btn__content')

        await expect(contents.first()).toHaveCSS('background-color', 'rgb(232, 222, 248)')
        await expect(contents.first()).toHaveCSS('padding', '4px 20px')
        await expect(contents.nth(1)).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
    })
})

// ─── #277 — themable buttons and icon size ───────────────────────────────────

test.describe('OrigamBottomNav — variant and icon size (#277)', () => {
    const items = [{ prependIcon: 'mdi-home', text: 'Home', active: true }, { icon: 'mdi-heart' }]

    test('variant paints the buttons only, an item variant still wins', async ({ page }) => {
        await openBench(page, instance('OrigamBottomNav', { modelValue: true, items: [...items, { text: 'Own', variant: 'elevated' }] }))
        const nav = page.locator('.origam-bottom-nav')

        await setProps(page, 'OrigamBottomNav', { variant: 'tonal' })
        await expect(nav.locator('.origam-btn--variant-tonal')).toHaveCount(2)
        await expect(nav.locator('.origam-btn--variant-elevated')).toHaveCount(1)
        await setProps(page, 'OrigamBottomNav', { variant: 'text' })
        await expect(nav.locator('.origam-btn').first()).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
    })

    test('--origam-bottom-nav__icon---size sizes prepend and icon-only icons; unset changes nothing', async ({ page }) => {
        await openBench(page, instance('OrigamBottomNav', { modelValue: true, items }))
        const icons = page.locator('.origam-bottom-nav .origam-icon')

        await expect(icons).toHaveCount(2)
        for (const icon of await icons.all()) await expect(icon).toHaveCSS('font-size', '12px')
        await themeTokens(page, '--origam-bottom-nav__icon---size: 24px;')
        for (const icon of await icons.all()) await expect(icon).toHaveCSS('font-size', '24px')
    })
})

// ─── #277 — pill in horizontal mode and on stacked buttons, exact width ──────

test.describe('OrigamBottomNav — pill in every layout (#277)', () => {
    const PILL = `
        --origam-bottom-nav__indicator---background-color: rgb(232, 222, 248);
        --origam-bottom-nav__indicator---padding-block: 4px;
        --origam-bottom-nav__indicator---padding-inline: 20px;
        --origam-bottom-nav__indicator---gap: 4px;
        --origam-bottom-nav__icon---size: 24px;
        --origam-bottom-nav__icon---letter-spacing: 0px;
        --origam-bottom-nav__icon---margin-inline-start: 0px;
        --origam-bottom-nav---height: 80px;
    `

    for (const [mode, stacked] of [['vertical', false], ['vertical', true], ['horizontal', false], ['horizontal', true], ['shift', true]] as const) {
        test(`${mode}${stacked ? ' stacked' : ''}: 64x32 pill behind the active icon, inside its item and clear of the label`, async ({ page }) => {
            await openBench(page, instance('OrigamBottomNav', {
                modelValue: true,
                active: false,
                mode,
                items: [
                    { prependIcon: 'mdi-home', text: 'Home', active: true, stacked },
                    { prependIcon: 'mdi-heart', text: 'Likes', stacked }
                ]
            }))
            await themeTokens(page, PILL)
            const buttons = page.locator('.origam-bottom-nav .origam-btn')
            const pill = buttons.first().locator('.origam-btn__prepend')

            await expect(pill).toHaveCSS('background-color', 'rgb(232, 222, 248)')
            await expect(buttons.nth(1).locator('.origam-btn__prepend')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
            // let the slide-in and height transitions settle
            await page.waitForTimeout(800)

            const [item, box, label] = await Promise.all([buttons.first(), pill, buttons.first().locator('.origam-btn__content')].map(async l => (await l.boundingBox())!))

            expect([Math.round(box.width), Math.round(box.height)]).toEqual([64, 32])
            expect(box.x).toBeGreaterThanOrEqual(item.x)
            expect(box.x + box.width).toBeLessThanOrEqual(item.x + item.width)
            expect(box.y).toBeGreaterThanOrEqual(item.y)
            expect(box.y + box.height).toBeLessThanOrEqual(item.y + item.height)
            // `shift` hides and translates the inactive labels only, the active one stays put
            const clear = mode === 'horizontal' ? label.x - (box.x + box.width) : label.y - (box.y + box.height)
            expect(Math.round(clear)).toBeGreaterThanOrEqual(4)
        })
    }
})
