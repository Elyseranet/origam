import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import { h, n } from './_support/data-layout-scene'

/**
 * RECIPE — Pattern canonique pour les specs e2e origam / Histoire (v3)
 *
 * ## Navigation directe vers le sandbox
 *
 *   On navigue vers l'URL du sandbox DIRECTEMENT :
 *     /__sandbox.html?storyId=<STORY_ID>&variantId=<STORY_ID>-<index>
 *
 *   Le composant est rendu directement dans la page (pas d'iframe).
 *   On localise via page.locator('.origam-chip').first()
 *
 * ## Stratégie "une navigation par variant"
 *
 *   Pour éviter les pages blanches intermittentes (Vue prend un temps
 *   indéterminé pour monter dans le sandbox Vite), chaque test ne
 *   navigue qu'UNE FOIS vers le sandbox et regroupe toutes les assertions
 *   sur ce variant. Cela minimise le nombre de cold starts Vue/Vite.
 *
 * ⚠️  JAMAIS waitForLoadState('networkidle') : le websocket HMR d'Histoire
 * ne se ferme jamais → networkidle ne résout JAMAIS → timeout garanti.
 *
 * ## Variants OrigamChip (index → titre)
 *
 *   0  → Design         init: { text: 'Chip', bgColor: 'primary' }
 *   1  → State          init: { bgColor: 'primary' }
 *   2  → Functional     init: { text: 'Chip', bgColor: 'primary' }
 *   3  → Events - click
 *   4  → Events - click:prepend
 *   5  → Events - click:append
 *   6  → Events - click:close
 *   7  → Events - group:selected
 *   8  → Events - update:modelValue
 *   9  → Slots - Default
 *  10  → Slots - Prepend
 *  11  → Slots - Append
 *  12  → Slots - Close
 *  13  → Slots - Filter
 *  14  → Prop — tonal (matrix)   (#1744)
 *  15  → Default (playground)
 */

// #1727 L5b — migrated from `e2e/chip.spec.ts`: each Histoire Variant the spec opens (the index in the
// header above) is a scene. `MDI_ICONS.HEART` / `ARROW_RIGHT` / `CLOSE` are spelled out. The bench
// carries a click listener (the `Default` Variant's `logEvent`) through `test:ChipClickable`.
const HEART = 'mdi:mdi-heart'
const ARROW_RIGHT = 'mdi:mdi-arrow-right'
const CLOSE = 'mdi:mdi-close'
const group = (props: Record<string, unknown>, chips: ReturnType<typeof n>[]) => h('div', {}, [n('OrigamChipGroup', props, chips)])

const SCENES: Record<number, ReturnType<typeof n>> = {
    0: n('OrigamChip', { text: 'Chip', bgColor: 'primary' }),
    1: n('OrigamChip', { bgColor: 'primary', text: 'Chip' }),
    2: n('OrigamChip', { text: 'Chip', bgColor: 'primary' }),
    3: n('OrigamChip', { link: true, bgColor: 'primary', text: 'Click me' }),
    4: n('OrigamChip', { bgColor: 'primary', prependIcon: HEART, text: 'Click the icon', prependAriaLabel: 'Open details' }),
    5: n('OrigamChip', { bgColor: 'primary', appendIcon: ARROW_RIGHT, text: 'Click the chevron', appendAriaLabel: 'Show options' }),
    6: n('OrigamChip', { closable: true, bgColor: 'primary', text: 'Close me' }),
    7: group({}, [n('OrigamChip', { value: 1, link: true, text: 'Option A' }), n('OrigamChip', { value: 2, link: true, text: 'Option B' })]),
    8: group({}, [n('OrigamChip', { value: 1, link: true, text: 'A' }), n('OrigamChip', { value: 2, link: true, text: 'B' })]),
    9: n('OrigamChip', {}, [h('span', { style: 'font-style: italic;' }, 'Custom slot content')]),
    10: n('OrigamChip', { text: 'With prepend' }, { prepend: [n('OrigamIcon', { icon: HEART, size: 'x-small' })] }),
    11: n('OrigamChip', { text: 'With append' }, { append: [n('OrigamIcon', { icon: ARROW_RIGHT, size: 'x-small' })] }),
    12: n('OrigamChip', { closable: true, text: 'Custom close' }, { close: [n('OrigamIcon', { icon: CLOSE, size: 'x-small' })] }),
    13: group({ filter: true }, [
        n('OrigamChip', { value: 1, filter: true, link: true, text: 'Option A' }, { filter: [n('OrigamIcon', { icon: HEART, size: 'x-small' })] }),
        n('OrigamChip', { value: 2, filter: true, link: true, text: 'Option B' })
    ]),
    15: n('test:ChipClickable', { text: 'Chip', bgColor: 'primary' }),
    16: h('div', {}, [
        h('p', { id: 'chip-in-p' }, [
            h('span', {}, 'before '),
            n('OrigamChip', { text: 'Chip', bgColor: 'primary', prependIcon: HEART, appendIcon: ARROW_RIGHT, closable: true }, undefined, { id: 'chip-in-p-chip' }),
            h('span', {}, ' after')
        ]),
        h('div', { id: 'chip-ref' }, [n('OrigamChip', { text: 'Chip', bgColor: 'primary', prependIcon: HEART, appendIcon: ARROW_RIGHT, closable: true }, undefined, { id: 'chip-ref-chip' })])
    ])
}

test.describe('OrigamChip', () => {
    test.setTimeout(60000)

    // ------------------------------------------------------------------ //
    // DESIGN (index 0)                                                     //
    // Une seule navigation — toutes les assertions design regroupées.      //
    // ------------------------------------------------------------------ //

    test('Design: root BEM class, bgColor=primary, text, size, density, pill, label', async ({ page }) => {
        await openBench(page, SCENES[0])
        const chip = page.locator('.origam-chip').first()
        await expect(chip).toBeVisible({ timeout: 30000 })

        // BEM root
        await expect(chip).toHaveClass(/origam-chip/)

        // bgColor=primary → utility class + non-transparent bg
        await expect(chip).toHaveClass(/origam--bg-primary/)
        const bg = await chip.evaluate(el => getComputedStyle(el).backgroundColor)
        expect(bg).not.toBe('rgba(0, 0, 0, 0)')
        expect(bg).not.toBe('transparent')

        // text prop renders inside the content area
        await expect(chip.locator('.origam-chip__content')).toContainText('Chip')

        // Size: the story's init-state does not set `size` — it resolves
        // through useDefaults() against the origam theme, which pins
        // `'origam-chip': { size: 'small', ... }` (packages/ds/src/themes/
        // origam.theme.ts, since commit 9a082b90 "sobre-as-default theme,
        // per-component defaults"). OrigamChip's own withDefaults() falls
        // back to SIZES.DEFAULT, but that only applies when no theme (and
        // no explicit prop) sets it — the theme wins here, by design.
        await expect(chip).toHaveClass(/origam-chip--size-small/)
        // density class: the chip emits a density class only when a density
        // prop is explicitly passed. With no density prop, useDensity emits
        // no class — the chip's SCSS resets --density via the scoped :root block.

        // pill / border: also theme defaults (`pill: true, border: true` on
        // 'origam-chip') — not component-own defaults (OrigamChip's
        // withDefaults() does not set either). `label` stays unset by both
        // the component and the theme, so it correctly stays absent.
        const classes = await chip.getAttribute('class') ?? ''
        expect(classes).toContain('origam-chip--pill')
        expect(classes).toContain('origam-chip--border')
        expect(classes).not.toContain('origam-chip--label')

        // Height follows from the theme-resolved size-small SCSS rule
        // (`--origam-chip---height-sm`, 24px) — not size-default's 32px.
        const height = await chip.evaluate(el => getComputedStyle(el).height)
        expect(height).toBe('24px')
    })

    // #1105 — `density` était inerte : `--origam-chip---density` écrit, jamais lu.
    // Mutation + mesure dans UN evaluate (classe liée à un computed, cf. CLAUDE.md).
    test('Design → density: compact < default < comfortable (hauteur calculée)', async ({ page }) => {
        await openBench(page, SCENES[0])
        const chip = page.locator('.origam-chip').first()
        await expect(chip).toBeVisible({ timeout: 30000 })
        const h = await chip.evaluate(el => {
            const out: Record<string, number> = {}
            for (const d of ['compact', 'default', 'comfortable']) {
                el.classList.remove('origam-chip--density-compact', 'origam-chip--density-default', 'origam-chip--density-comfortable')
                el.classList.add(`origam-chip--density-${d}`)
                out[d] = parseFloat(getComputedStyle(el).height)
            }
            return out
        })
        expect(h.compact).toBeLessThan(h.default)
        expect(h.default).toBeLessThan(h.comfortable)
    })

    // ------------------------------------------------------------------ //
    // ROUNDED SCSS rules — injected classes, same Design variant (idx 0)  //
    // ------------------------------------------------------------------ //

    test('Design → Rounded SCSS: --rounded-shaped, --rounded-shaped-invert, --label radius', async ({ page }) => {
        await openBench(page, SCENES[0])
        const chip = page.locator('.origam-chip').first()
        await expect(chip).toBeVisible({ timeout: 30000 })

        // --rounded-shaped: TL+BR rounded, TR+BL = 0
        const radiiShaped = await chip.evaluate(el => {
            el.classList.add('origam-chip--rounded-shaped')
            const cs = getComputedStyle(el)
            const r = { tl: cs.borderTopLeftRadius, tr: cs.borderTopRightRadius, br: cs.borderBottomRightRadius, bl: cs.borderBottomLeftRadius }
            el.classList.remove('origam-chip--rounded-shaped')
            return r
        })
        expect(radiiShaped.tl, 'shaped TL').not.toBe('0px')
        expect(radiiShaped.br, 'shaped BR').not.toBe('0px')
        expect(radiiShaped.tr, 'shaped TR').toBe('0px')
        expect(radiiShaped.bl, 'shaped BL').toBe('0px')
        expect(radiiShaped.tl).toBe(radiiShaped.br)

        // --rounded-shaped-invert: TR+BL rounded, TL+BR = 0
        const radiiInvert = await chip.evaluate(el => {
            el.classList.add('origam-chip--rounded-shaped-invert')
            const cs = getComputedStyle(el)
            const r = { tl: cs.borderTopLeftRadius, tr: cs.borderTopRightRadius, br: cs.borderBottomRightRadius, bl: cs.borderBottomLeftRadius }
            el.classList.remove('origam-chip--rounded-shaped-invert')
            return r
        })
        expect(radiiInvert.tr, 'invert TR').not.toBe('0px')
        expect(radiiInvert.bl, 'invert BL').not.toBe('0px')
        expect(radiiInvert.tl, 'invert TL').toBe('0px')
        expect(radiiInvert.br, 'invert BR').toBe('0px')
        expect(radiiInvert.tr).toBe(radiiInvert.bl)

        // --label: border-radius = 4px.
        // The Design variant carries `.origam-chip--pill` at rest (theme
        // default `pill: true` on 'origam-chip', origam.theme.ts) — confirmed
        // by the sibling "Design" test just above. `&--label` (line ~595)
        // and `&--pill` (line ~608) are equal-specificity BEM modifiers;
        // `&--pill` is declared AFTER `&--label` on purpose (de58dbdc, #C7:
        // "pill restores the full radius over anything that squared it —
        // label, or a rounded utility class") so it WINS when both classes
        // are present. Testing `--label` in isolation requires removing the
        // baseline `--pill` first, or this measures the pill/label conflict
        // instead of `--label` on its own. Verified live (Chromium):
        // labelWithPill=9999px, labelWithoutPill=4px.
        const hadPill = await chip.evaluate(el => el.classList.contains('origam-chip--pill'))
        const labelRadius = await chip.evaluate(el => {
            el.classList.remove('origam-chip--pill')
            el.classList.add('origam-chip--label')
            const r = getComputedStyle(el).borderRadius
            el.classList.remove('origam-chip--label')
            return r
        })
        expect(labelRadius).toBe('4px')
        if (hadPill) {
            await chip.evaluate(el => el.classList.add('origam-chip--pill'))
        }

        // Non-regression for de58dbdc: `--pill` explicitly wins over
        // `--label` when both are present (the documented opt-in behaviour,
        // not a leftover default).
        const pillOverLabel = await chip.evaluate(el => {
            el.classList.add('origam-chip--pill', 'origam-chip--label')
            const r = getComputedStyle(el).borderRadius
            el.classList.remove('origam-chip--label')
            return r
        })
        expect(pillOverLabel).toBe('9999px')
    })

    // ------------------------------------------------------------------ //
    // STATE (index 1)                                                      //
    // ------------------------------------------------------------------ //

    test('State: bgColor=primary, overlay opacity 0 at rest', async ({ page }) => {
        await openBench(page, SCENES[1])
        const chip = page.locator('.origam-chip').first()
        await expect(chip).toBeVisible({ timeout: 30000 })
        await expect(chip).toHaveClass(/origam--bg-primary/)

        // overlay opacity = 0 at rest (chip is not a link here)
        const overlay = chip.locator('.origam-chip__overlay')
        const count = await overlay.count()
        if (count > 0) {
            const opacity = await overlay.evaluate(el => getComputedStyle(el).opacity)
            expect(parseFloat(opacity)).toBe(0)
        }
    })

    // ------------------------------------------------------------------ //
    // FUNCTIONAL (index 2)                                                 //
    // ------------------------------------------------------------------ //

    test('Functional: no disabled/closable by default, SCSS --disabled/--label rules work', async ({ page }) => {
        await openBench(page, SCENES[2])
        const chip = page.locator('.origam-chip').first()
        await expect(chip).toBeVisible({ timeout: 30000 })
        await expect(chip).toHaveClass(/origam--bg-primary/)

        // disabled=false by default
        const classes = await chip.getAttribute('class') ?? ''
        expect(classes).not.toContain('origam-chip--disabled')

        // pointer-events auto when not disabled
        const ptrEventsDefault = await chip.evaluate(el => getComputedStyle(el).pointerEvents)
        expect(ptrEventsDefault).toBe('auto')

        // SCSS --disabled: pointer-events: none
        const ptrEventsDisabled = await chip.evaluate(el => {
            el.classList.add('origam-chip--disabled')
            const v = getComputedStyle(el).pointerEvents
            el.classList.remove('origam-chip--disabled')
            return v
        })
        expect(ptrEventsDisabled).toBe('none')

        // SCSS --label: border-radius 4px.
        // This variant's <origam-chip> does not bind :pill either, so it
        // also inherits the theme default `pill: true` (origam.theme.ts) —
        // same collision as the "Design → Rounded SCSS" test above:
        // `&--pill` (declared after `&--label`, de58dbdc/#C7) wins the
        // border-radius when both classes are present. Remove the baseline
        // `--pill` to measure `--label` in isolation.
        const hadPill = await chip.evaluate(el => el.classList.contains('origam-chip--pill'))
        const labelRadius = await chip.evaluate(el => {
            el.classList.remove('origam-chip--pill')
            el.classList.add('origam-chip--label')
            const r = getComputedStyle(el).borderRadius
            el.classList.remove('origam-chip--label')
            return r
        })
        expect(labelRadius).toBe('4px')
        if (hadPill) {
            await chip.evaluate(el => el.classList.add('origam-chip--pill'))
        }

        // closable=false by default: no close button
        await expect(chip.locator('.origam-chip__close')).toHaveCount(0)
    })

    // ------------------------------------------------------------------ //
    // EVENTS - click (index 3)                                            //
    // ------------------------------------------------------------------ //

    test('Events - click: chip is visible, has --link class, click does not throw', async ({ page }) => {
        await openBench(page, SCENES[3])
        const chip = page.locator('.origam-chip').first()
        await expect(chip).toBeVisible({ timeout: 30000 })
        await expect(chip).toContainText('Click me')
        await expect(chip).toHaveClass(/origam-chip--link/)
        await chip.click()
        await chip.click()
    })

    // ------------------------------------------------------------------ //
    // EVENTS - click:prepend (index 4)                                    //
    // ------------------------------------------------------------------ //

    test('Events - click:prepend: prepend area present, click does not throw', async ({ page }) => {
        await openBench(page, SCENES[4])
        const chip = page.locator('.origam-chip').first()
        await expect(chip).toBeVisible({ timeout: 30000 })
        const prepend = chip.locator('.origam-chip__prepend').first()
        await expect(prepend).toBeAttached()
        await expect(prepend).toBeVisible()
        await prepend.click()
    })

    // ------------------------------------------------------------------ //
    // EVENTS - click:append (index 5)                                     //
    // ------------------------------------------------------------------ //

    test('Events - click:append: append area present, click does not throw', async ({ page }) => {
        await openBench(page, SCENES[5])
        const chip = page.locator('.origam-chip').first()
        await expect(chip).toBeVisible({ timeout: 30000 })
        const append = chip.locator('.origam-chip__append').first()
        await expect(append).toBeAttached()
        await expect(append).toBeVisible()
        await append.click()
    })

    // ------------------------------------------------------------------ //
    // EVENTS - click:close (index 6)                                      //
    // ------------------------------------------------------------------ //

    test('Events - click:close: close button present with correct margin, click does not throw', async ({ page }) => {
        await openBench(page, SCENES[6])
        const chip = page.locator('.origam-chip').first()
        await expect(chip).toBeVisible({ timeout: 30000 })
        await expect(chip).toContainText('Close me')

        const closeBtn = chip.locator('.origam-chip__close').first()
        await expect(closeBtn).toBeAttached()
        await expect(closeBtn).toBeVisible()

        // Non-regression: close button margin-inline-start >= 4px (breathing room from content)
        const layout = await chip.evaluate(el => {
            const close = el.querySelector('.origam-chip__close') as HTMLElement | null
            if (!close) return null
            return { marginInlineStart: getComputedStyle(close).marginInlineStart }
        })
        expect(layout).not.toBeNull()
        expect(parseFloat(layout!.marginInlineStart), 'margin-inline-start >= 4px').toBeGreaterThanOrEqual(4)

        await closeBtn.click()
    })

    // ------------------------------------------------------------------ //
    // EVENTS - group:selected (index 7)                                   //
    // ------------------------------------------------------------------ //

    test('Events - group:selected: chip-group renders 2 chips, click does not throw', async ({ page }) => {
        await openBench(page, SCENES[7])
        const chips = page.locator('.origam-chip')
        await expect(chips.first()).toBeVisible({ timeout: 30000 })
        await expect(chips).toHaveCount(2)
        await chips.first().click()
    })

    // ------------------------------------------------------------------ //
    // KEYBOARD ACTIVATION — issue #439 (real browser, index 7)             //
    //                                                                      //
    // `@keydown="isClickable && !isLink && handleKeydown"` compiled to a   //
    // discarded function REFERENCE — Enter/Space never invoked the        //
    // handler. Runtime proof: focus a chip via keyboard, press Enter,     //
    // assert the group-membership class (`origam-chip--selected`) that    //
    // ONLY the click→toggle path can add actually appears. Chip's tag     //
    // defaults to `span` here (not a native button), so this exercises    //
    // the manual keydown path exactly as a real user's keyboard would —   //
    // no reliance on jsdom, which cannot synthesize the UA's native       //
    // Enter/Space-to-click behaviour for real `<button>` elements anyway. //
    // ------------------------------------------------------------------ //

    test('Keyboard: Enter on a focused chip toggles group selection', async ({ page }) => {
        await openBench(page, SCENES[7])
        const first = page.locator('.origam-chip').first()
        await expect(first).toBeVisible({ timeout: 30000 })
        await expect(first).not.toHaveClass(/origam-chip--selected/)

        await first.focus()
        await page.keyboard.press('Enter')

        await expect(first).toHaveClass(/origam-chip--selected/)
    })

    test('Keyboard: Space on a focused chip toggles group selection', async ({ page }) => {
        await openBench(page, SCENES[7])
        const second = page.locator('.origam-chip').nth(1)
        await expect(second).toBeVisible({ timeout: 30000 })
        await expect(second).not.toHaveClass(/origam-chip--selected/)

        await second.focus()
        await page.keyboard.press(' ')

        await expect(second).toHaveClass(/origam-chip--selected/)
    })

    // ------------------------------------------------------------------ //
    // EVENTS - update:modelValue (index 8)                                //
    // ------------------------------------------------------------------ //

    test('Events - update:modelValue: chip-group renders chips A and B, click does not throw', async ({ page }) => {
        await openBench(page, SCENES[8])
        const chips = page.locator('.origam-chip')
        await expect(chips.first()).toBeVisible({ timeout: 30000 })
        await expect(chips).toHaveCount(2)
        await chips.first().click()
    })

    // ------------------------------------------------------------------ //
    // SLOTS - Default (index 9)                                           //
    // ------------------------------------------------------------------ //

    test('Slots - Default: custom italic content rendered inside chip content area', async ({ page }) => {
        await openBench(page, SCENES[9])
        const chip = page.locator('.origam-chip').first()
        await expect(chip).toBeVisible({ timeout: 30000 })
        // Story renders: <span style="font-style: italic;">Custom slot content</span>
        await expect(chip).toContainText('Custom slot content')
        await expect(chip.locator('.origam-chip__content')).toContainText('Custom slot content')
    })

    // ------------------------------------------------------------------ //
    // SLOTS - Prepend (index 10)                                          //
    // ------------------------------------------------------------------ //

    test('Slots - Prepend: origam-icon in prepend area, chip text "With prepend"', async ({ page }) => {
        await openBench(page, SCENES[10])
        const chip = page.locator('.origam-chip').first()
        await expect(chip).toBeVisible({ timeout: 30000 })
        await expect(chip).toContainText('With prepend')
        await expect(chip.locator('.origam-chip__prepend .origam-icon')).toBeAttached()
    })

    // ------------------------------------------------------------------ //
    // SLOTS - Append (index 11)                                           //
    // ------------------------------------------------------------------ //

    test('Slots - Append: origam-icon in append area, chip text "With append"', async ({ page }) => {
        await openBench(page, SCENES[11])
        const chip = page.locator('.origam-chip').first()
        await expect(chip).toBeVisible({ timeout: 30000 })
        await expect(chip).toContainText('With append')
        await expect(chip.locator('.origam-chip__append .origam-icon')).toBeAttached()
    })

    // ------------------------------------------------------------------ //
    // SLOTS - Close (index 12)                                            //
    // ------------------------------------------------------------------ //

    test('Slots - Close: custom icon in close button, chip text "Custom close"', async ({ page }) => {
        await openBench(page, SCENES[12])
        const chip = page.locator('.origam-chip').first()
        await expect(chip).toBeVisible({ timeout: 30000 })
        await expect(chip).toContainText('Custom close')
        await expect(chip.locator('.origam-chip__close')).toBeAttached()
        await expect(chip.locator('.origam-chip__close .origam-icon')).toBeAttached()
    })

    // ------------------------------------------------------------------ //
    // SLOTS - Filter (index 13)                                           //
    // The filter slot requires group context + filter=true + chip selected//
    // ------------------------------------------------------------------ //

    test('Slots - Filter: chip-group renders, clicking a chip shows filter area', async ({ page }) => {
        await openBench(page, SCENES[13])
        const chips = page.locator('.origam-chip')
        await expect(chips.first()).toBeVisible({ timeout: 30000 })
        await expect(chips).toHaveCount(2)
        // Click option A to select it — filter slot becomes visible
        await chips.first().click()
        await page.waitForTimeout(300)
        await expect(chips.first().locator('.origam-chip__filter')).toBeAttached()
    })

    // ------------------------------------------------------------------ //
    // DEFAULT playground (index 15)                                       //
    // ------------------------------------------------------------------ //

    // #530 — a purely clickable chip (has a `@click` listener, not a link,
    // not closable, no focusable prepend/append zone) now renders a real
    // `<button type="button">` instead of a `<span>` playing pretend at
    // interactivity: a `<span>` carried a `type="button"` attribute that
    // axe correctly flagged as invalid outside `<button>`/`<input>`/…, and
    // had no implicit role at all for assistive tech. See `OrigamChip.vue`'s
    // `isButtonSafe` / `rootTag` computeds for the exact content-model
    // guard (link / close / focusable zones still keep `span`/`a`).
    test('Default (playground): bgColor=primary, text "Chip", clickable → tag=button', async ({ page }) => {
        await openBench(page, SCENES[15])
        const chip = page.locator('.origam-chip').first()
        await expect(chip).toBeVisible({ timeout: 30000 })
        await expect(chip).toHaveClass(/origam--bg-primary/)
        await expect(chip).toContainText('Chip')
        const tag = await chip.evaluate(el => el.tagName.toLowerCase())
        expect(tag).toBe('button')
        await expect(chip).toHaveAttribute('type', 'button')
    })

    // #1928 — a chip inside a <p>: every element it renders is phrasing content, so the
    // HTML parser keeps it in the paragraph (a <div> would close the <p>, Vue then
    // reports a hydration children mismatch). The box numbers are the layout guard.
    test('Inside a <p>: stays a descendant, no <div> in its subtree, box unchanged', async ({ page }) => {
        await openBench(page, SCENES[16])
        const chip = page.locator('#chip-in-p .origam-chip')
        await expect(chip).toBeVisible({ timeout: 30000 })
        expect(await chip.evaluate(el => el.parentElement?.id)).toBe('chip-in-p')
        const measure = (loc: typeof chip) => loc.evaluate(el => {
            const cs = getComputedStyle(el)
            const r = el.getBoundingClientRect()
            return { w: r.width, h: r.height, padding: cs.padding, display: cs.display }
        })
        const box = await measure(chip)
        const ref = await measure(page.locator('#chip-ref .origam-chip'))
        console.log('CHIP_BOX', JSON.stringify({ box, ref }))
        expect(Math.abs(box.w - ref.w)).toBeLessThanOrEqual(0.5)
        expect(Math.abs(box.h - ref.h)).toBeLessThanOrEqual(0.5)
        expect(box.padding).toBe(ref.padding)
        expect(box.display).toBe(ref.display)
        expect(await chip.locator('div').count()).toBe(0)
    })
})

// #1920 — height + inline padding through props, from a theme/provider block; width follows the text.
test.describe('OrigamChip — height / paddingInline (#1920)', () => {
    const measure = (chip: import('@playwright/test').Locator) => chip.evaluate((el) => {
        const cs = getComputedStyle(el)

        return { height: cs.height, pl: cs.paddingLeft, pr: cs.paddingRight, width: el.getBoundingClientRect().width }
    })

    test('instance props: height 28 / paddingInline 12, width follows the text', async ({ page }) => {
        await openBench(page, [
            instance('OrigamChip', { text: 'A', height: 28, paddingInline: 12 }, { id: 'short' }),
            instance('OrigamChip', { text: 'A much longer chip text', height: 28, paddingInline: 12 }, { id: 'long' })
        ])
        const chips = page.locator('.origam-chip')
        await expect(chips).toHaveCount(2)
        const short = await measure(chips.nth(0))
        const long = await measure(chips.nth(1))
        expect(short).toMatchObject({ height: '28px', pl: '12px', pr: '12px' })
        expect(long).toMatchObject({ height: '28px', pl: '12px', pr: '12px' })
        expect(long.width).toBeGreaterThan(short.width)
    })

    test('theme block reaches the chip, instance override beats it', async ({ page }) => {
        await openBench(page, instance('test:ChipThemed', {}, { id: 'themed' }))
        const chips = page.locator('.origam-chip')
        await expect(chips).toHaveCount(3)
        const a = await measure(chips.nth(0))
        const b = await measure(chips.nth(1))
        const over = await measure(chips.nth(2))
        expect(a).toMatchObject({ height: '28px', pl: '12px', pr: '12px' })
        expect(b).toMatchObject({ height: '28px', pl: '12px', pr: '12px' })
        expect(b.width).toBeGreaterThan(a.width)
        expect(over).toMatchObject({ height: '36px', pl: '20px', pr: '20px' })
    })
})
