import { expect, test, type Page } from '@playwright/test'
import { MDI_ICONS } from '../../ds/src/enums/Commons/mdi.enum'
import { instance, openBench } from './_support/bench'
import type { IPlaygroundInstance } from '../../playground/src/interfaces/Scene/playground-instance.interface'

/**
 * OrigamBtn — migrated from `e2e/btn.spec.ts` (Histoire) to the playground
 * bench (#1727). Every test body is UNCHANGED; only the navigation moved:
 * `page.goto(variantUrl(n))` + `frameLocator('iframe[src*="__sandbox"]')`
 * became `openBench(page, VARIANT[n])`, and `VARIANT[n]` is the scene the
 * Histoire Variant `n` of `OrigamBtn.story.vue` rendered — same props (its
 * `init-state`, `undefined` keys dropped), same slots.
 *
 * Index → Variant (as in the original): 0 Design, 1 State, 2 Functional,
 * 5 Events - click, 6 Events - group:selected, 8..12 Slots - Default /
 * Prepend / Append / Loader / Wrapper, 18 Default.
 *
 * Fidelity notes, each checked against what the assertions read:
 * - Variant 1 also rendered a disabled matrix after the first button; every
 *   test reads `.origam-btn`.first(), so only that button is kept.
 * - Variant 8's `<strong>Custom</strong> content` and Variant 12's wrapper
 *   markup become plain slot TEXT: the assertions read text only.
 */
const btn = (props: IPlaygroundInstance['props'], extra: Partial<IPlaygroundInstance> = {}) => instance('OrigamBtn', props, extra)

const VARIANT: Record<number, IPlaygroundInstance> = {
    0: btn({ color: 'white', bgColor: 'primary', text: 'Button' }),
    1: btn({ bgColor: 'primary', text: 'Button' }),
    2: btn({ color: 'primary', loading: false, text: 'Button' }),
    5: btn({ color: 'primary', text: 'Click me' }),
    6: instance('OrigamBtnToggle', {}, {
        children: { default: [btn({ color: 'primary', text: 'First' }, { id: 'first' }), btn({ color: 'primary', text: 'Second' }, { id: 'second' })] }
    }),
    8: btn({}, { slotContent: 'Custom content' }),
    9: btn({ text: 'Button' }, { children: { prepend: [instance('OrigamIcon', { icon: MDI_ICONS.HEART })] } }),
    10: btn({ text: 'Button' }, { children: { append: [instance('OrigamIcon', { icon: MDI_ICONS.ARROW_RIGHT })] } }),
    11: btn({ loading: true, text: 'Button' }, { slotTexts: { loader: 'Loading...' } }),
    12: btn({}, { slotTexts: { wrapper: 'Wrapper content' } }),
    18: btn({ color: 'primary', text: 'Button' })
}

test.describe('OrigamBtn', () => {
    test.setTimeout(45000)

    // ------------------------------------------------------------------ //
    // DESIGN (index 0)                                                     //
    // init: { color: 'white', bgColor: 'primary', text: 'Button' }        //
    // ------------------------------------------------------------------ //

    test.describe('Design', () => {
        test('renders the btn root with BEM class', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[0])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
        })

        test('bgColor=primary applies the utility class origam--bg-primary', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[0])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            await expect(btn).toHaveClass(/origam--bg-primary/)
        })

        test('bgColor=primary produces a non-transparent background from the token', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[0])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            // The Design variant's `variant` is left unset in init-state, so it
            // now resolves through useDefaults() against the origam theme,
            // which pins `'origam-btn': { variant: 'text', size: 'small' }`
            // (packages/ds/src/themes/origam.theme.ts, since commit 9a082b90
            // "sobre-as-default theme, per-component defaults" — dated AFTER
            // this test was written). `.origam-btn--variant-text` forces
            // `background-color: transparent !important` — a deliberate,
            // older rule (2026-04-26) already guarded by the dedicated
            // "--variant-text: background-color declaration is transparent
            // !important" spec further down this file. So the LIVE btn is
            // always transparent here, by design, regardless of whether the
            // bgColor token itself resolves correctly.
            //
            // Probe the token in isolation instead: a bare element carrying
            // only the origam--bg-primary utility class (no variant modifier)
            // reveals whether the token is broken (falls back to transparent
            // / UA gray) or resolves to a real color — which is what this
            // test actually guards against.
            const bg = await btn.evaluate(el => {
                const probe = document.createElement('span')
                probe.className = 'origam--bg-primary'
                el.ownerDocument.body.appendChild(probe)
                const resolved = getComputedStyle(probe).backgroundColor
                probe.remove()
                return resolved
            })
            // Must NOT be transparent or the browser default (gray).
            // The primary token resolves to a non-transparent color.
            expect(bg).not.toBe('rgba(0, 0, 0, 0)')
            expect(bg).not.toBe('transparent')
            // Background must come from the token — not an inline hex.
            // rgb(124, 58, 237) is the origam primary at the time of writing;
            // we assert it is NOT gray (230,230,230) which is the CSS fallback.
            expect(bg).not.toBe('rgb(230, 230, 230)')
        })

        test('text prop renders the label inside the btn', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[0])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            await expect(btn.locator('.origam-btn__content')).toContainText('Button')
        })

        test('theme-default size class is applied (size-small)', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[0])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            // The Design variant leaves `size` unset in init-state, so it
            // resolves through useDefaults() against the origam theme, which
            // pins `'origam-btn': { variant: 'text', size: 'small' }`
            // (packages/ds/src/themes/origam.theme.ts, since commit 9a082b90,
            // dated AFTER this test was originally written against
            // OrigamBtn's own component-level default of size-default).
            await expect(btn).toHaveClass(/origam-btn--size-small/)
        })

        test('default density class is applied (density-default)', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[0])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            await expect(btn).toHaveClass(/origam-btn--density-default/)
        })
    })

    // ------------------------------------------------------------------ //
    // STATE (index 1)                                                      //
    // init: { bgColor: 'primary' }                                        //
    // ------------------------------------------------------------------ //

    test.describe('State', () => {
        test('renders with bgColor=primary in resting state', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[1])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            await expect(btn).toHaveClass(/origam--bg-primary/)
        })

        test('resting state: overlay opacity is 0 (no hover/active)', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[1])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            const overlayOpacity = await btn.locator('.origam-btn__overlay').evaluate(
                el => getComputedStyle(el).opacity
            )
            // In resting state the overlay has opacity 0
            expect(parseFloat(overlayOpacity)).toBe(0)
        })
    })

    // ------------------------------------------------------------------ //
    // FUNCTIONAL (index 2)                                                 //
    // init: { color: 'primary', enabled: false (loading=false) }          //
    // ------------------------------------------------------------------ //

    test.describe('Functional', () => {
        test('renders btn with color=primary utility class', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[2])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            await expect(btn).toHaveClass(/origam--color-primary/)
        })

        test('enabled=false: no loading class in initial state', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[2])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            const classes = await btn.getAttribute('class')
            expect(classes).not.toContain('origam-btn--loading')
        })

        test('disabled=false: pointer-events are auto in initial state', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[2])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            const ptrEvents = await btn.evaluate(el => getComputedStyle(el).pointerEvents)
            expect(ptrEvents).toBe('auto')
        })

        test('SCSS --disabled: adding the class shows not-allowed and keeps pointer events (#1097)', async ({ page }) => {
            // The SCSS rule `.origam-btn--disabled { cursor: not-allowed }` is scoped.
            // We inject the class programmatically into the sandbox DOM to verify the
            // rule is compiled and applied — this tests the stylesheet, not the prop logic.
            const sandbox = await openBench(page, VARIANT[2])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            const cursor = await btn.evaluate(el => {
                el.classList.add('origam-btn--disabled')
                return getComputedStyle(el).cursor
            })
            expect(cursor).toBe('not-allowed')
        })

        test('SCSS --loading: adding the class disables pointer events', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[2])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            const ptrEvents = await btn.evaluate(el => {
                el.classList.add('origam-btn--loading')
                return getComputedStyle(el).pointerEvents
            })
            expect(ptrEvents).toBe('none')
        })

        test('SCSS --block: adding the class makes btn flex full-width', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[2])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            const display = await btn.evaluate(el => {
                el.classList.add('origam-btn--block')
                return getComputedStyle(el).display
            })
            expect(display).toBe('flex')
        })
    })

    // ------------------------------------------------------------------ //
    // EVENTS (indexes 5–7)                                                 //
    // ------------------------------------------------------------------ //

    test.describe('Events - click', () => {
        test('renders a clickable button labelled "Click me"', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[5])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            await expect(btn).toContainText('Click me')
        })

        test('click does not throw (logEvent side-effect is not assertable headlessly)', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[5])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            // Three clicks — no error = success. logEvent() is an Histoire-internal
            // side-effect that cannot be observed from the outer page.
            await btn.click()
            await btn.click()
            await btn.click()
        })
    })

    test.describe('Events - group:selected', () => {
        test('renders a standard btn (group context not available standalone)', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[6])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
        })
    })

    // ------------------------------------------------------------------ //
    // SLOTS (indexes 8–12)                                                 //
    // ------------------------------------------------------------------ //

    test.describe('Slots - Default', () => {
        test('default slot renders custom content ("Custom content")', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[8])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            // Story renders: <strong>Custom</strong> content
            await expect(btn).toContainText('Custom')
            await expect(btn).toContainText('content')
        })
    })

    test.describe('Slots - Prepend', () => {
        test('prepend slot renders an origam-icon inside the prepend area', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[9])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            await expect(btn.locator('.origam-btn__prepend .origam-icon')).toBeAttached()
        })
    })

    test.describe('Slots - Append', () => {
        test('append slot renders an origam-icon inside the append area', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[10])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            await expect(btn.locator('.origam-btn__append .origam-icon')).toBeAttached()
        })
    })

    test.describe('Slots - Loader', () => {
        /**
         * Story: <origam-btn loading text="Button"><template #loader><span>Loading...</span></template></origam-btn>
         *
         * Since lot 2a (#1080) the `#loader` slot replaces the built-in
         * spinner / strip for EVERY loading kind (it used to be reachable
         * only under the removed skeleton mode). The label stays in the DOM.
         */
        test('loading=true: the #loader slot replaces the built-in spinner, the label stays', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[11])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            await expect(btn).toHaveClass(/origam-btn--loading/)
            await expect(btn).toHaveClass(/origam-btn--loader-circular/)
            await expect(btn).toContainText('Loading...')
            await expect(btn).toContainText('Button')
            await expect(btn.locator('.origam-progress--circular')).toHaveCount(0)
        })

        test('loading=true: pointer-events are disabled on the btn', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[11])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            const ptrEvents = await btn.evaluate(el => getComputedStyle(el).pointerEvents)
            expect(ptrEvents).toBe('none')
        })
    })

    test.describe('Slots - Wrapper', () => {
        test('wrapper slot replaces btn inner content with custom markup', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[12])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            // Story renders: <span>Wrapper</span><strong>content</strong>
            await expect(btn).toContainText('Wrapper')
            await expect(btn).toContainText('content')
        })
    })

    // ------------------------------------------------------------------ //
    // DEFAULT — playground (index 18)                                      //
    // init: { color: 'primary', text: 'Button' }                          //
    // ------------------------------------------------------------------ //

    test.describe('Default (playground)', () => {
        test('renders a btn with color=primary and text "Button"', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[18])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            await expect(btn).toHaveClass(/origam--color-primary/)
            await expect(btn).toContainText('Button')
        })

        test('is a native <button> element by default (tag=button)', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[18])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            const tag = await btn.evaluate(el => el.tagName.toLowerCase())
            expect(tag).toBe('button')
        })
    })

    // ------------------------------------------------------------------ //
    // ROUNDED — SCSS asymmetric corner shapes                              //
    // Tested via class injection against the Design variant.              //
    // Note: the story does not have a dedicated Rounded variant; the      //
    // "Rounded" control lives in Design's #controls panel. We verify the  //
    // SCSS rules by injecting the modifier classes programmatically.      //
    // ------------------------------------------------------------------ //

    test.describe('Rounded SCSS rules', () => {
        test('--rounded-shaped: TL+BR rounded, TR+BL = 0', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[0])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            const radii = await btn.evaluate(el => {
                el.classList.add('origam-btn--rounded-shaped')
                const cs = getComputedStyle(el)
                return {
                    tl: cs.borderTopLeftRadius,
                    tr: cs.borderTopRightRadius,
                    br: cs.borderBottomRightRadius,
                    bl: cs.borderBottomLeftRadius
                }
            })
            expect(radii.tl, 'top-left should be rounded').not.toBe('0px')
            expect(radii.br, 'bottom-right should be rounded').not.toBe('0px')
            expect(radii.tr, 'top-right should be 0').toBe('0px')
            expect(radii.bl, 'bottom-left should be 0').toBe('0px')
            expect(radii.tl).toBe(radii.br)
        })

        test('--rounded-shaped-invert: TR+BL rounded, TL+BR = 0', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[0])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            const radii = await btn.evaluate(el => {
                el.classList.add('origam-btn--rounded-shaped-invert')
                const cs = getComputedStyle(el)
                return {
                    tl: cs.borderTopLeftRadius,
                    tr: cs.borderTopRightRadius,
                    br: cs.borderBottomRightRadius,
                    bl: cs.borderBottomLeftRadius
                }
            })
            expect(radii.tr, 'top-right should be rounded').not.toBe('0px')
            expect(radii.bl, 'bottom-left should be rounded').not.toBe('0px')
            expect(radii.tl, 'top-left should be 0').toBe('0px')
            expect(radii.br, 'bottom-right should be 0').toBe('0px')
            expect(radii.tr).toBe(radii.bl)
        })
    })

    // ------------------------------------------------------------------ //
    // VARIANT SCSS classes                                                 //
    // ------------------------------------------------------------------ //

    test.describe('Variant SCSS rules', () => {
        test('--variant-outlined: adds border-style solid from the scoped rule', async ({ page }) => {
            // The outlined rule adds border-style via the scoped CSS selector.
            // We verify the border declaration (the reliable headless-assertable part).
            //
            // NOTE on background-color: the rule does declare `background-color: transparent
            // !important`, which wins over the component's own bg rule. However,
            // getComputedStyle() returns the resolved painted color — if the parent container
            // has a background, "transparent" propagates the parent's color through and the
            // computed value is NOT rgba(0,0,0,0) but the parent's bg. This is correct CSS
            // behaviour, not a bug. Asserting the computed bg in a sandbox with an opaque
            // parent would produce a false negative. We therefore assert border-style only.
            const sandbox = await openBench(page, VARIANT[2])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            const borderStyle = await btn.evaluate(el => {
                el.classList.add('origam-btn--variant-outlined')
                return getComputedStyle(el).borderTopStyle
            })
            expect(borderStyle).toBe('solid')
        })

        test('--variant-outlined: background-color declaration is transparent !important (stylesheet inspection)', async ({ page }) => {
            // Directly inspect the stylesheet to verify the SCSS compiled correctly.
            // This tests the rule's existence and priority, not the painted color.
            const sandbox = await openBench(page, VARIANT[2])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            const ruleCheck = await btn.evaluate(el => {
                el.classList.add('origam-btn--variant-outlined')
                for (const sheet of document.styleSheets) {
                    try {
                        for (const rule of sheet.cssRules) {
                            if (rule.selectorText && el.matches(rule.selectorText)) {
                                const bg = rule.style?.getPropertyValue('background-color')
                                const priority = rule.style?.getPropertyPriority('background-color')
                                if (bg === 'transparent' && priority === 'important') {
                                    return true
                                }
                            }
                        }
                    } catch { /* unreadable cross-origin stylesheet — skip */ }
                }
                return false
            })
            expect(ruleCheck, 'variant-outlined rule must have background-color: transparent !important').toBe(true)
        })

        // #1222 — plus de `!important` : l'etat actif doit pouvoir peindre (btn-text-active.spec.ts).
        test('--variant-text: background-color declaration is transparent, NOT !important (stylesheet inspection)', async ({ page }) => {
            const sandbox = await openBench(page, VARIANT[2])
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 12000 })
            const ruleCheck = await btn.evaluate(el => {
                el.classList.add('origam-btn--variant-text')
                for (const sheet of document.styleSheets) {
                    try {
                        for (const rule of sheet.cssRules) {
                            if (rule.selectorText && el.matches(rule.selectorText)) {
                                const bg = rule.style?.getPropertyValue('background-color')
                                const priority = rule.style?.getPropertyPriority('background-color')
                                if (bg === 'transparent' && priority === '') {
                                    return true
                                }
                            }
                        }
                    } catch { /* unreadable cross-origin stylesheet — skip */ }
                }
                return false
            })
            expect(ruleCheck, 'variant-text rule must have background-color: transparent without !important').toBe(true)
        })
    })
    // #1736 — `overlay: false` switches the state veil off (hover, focus-visible, active).
    test.describe('overlay prop', () => {
        const hoveredOverlayOpacity = async (page: import('@playwright/test').Page, overlay?: boolean) => {
            const sandbox = await openBench(page, btn({ color: 'primary', text: 'Button', ...(overlay === undefined ? {} : { overlay }) }))
            const el = sandbox.locator('.origam-btn').first()
            await expect(el).toBeVisible({ timeout: 12000 })
            await el.hover()
            await page.waitForTimeout(600) // root transition is 0.28s
            return el.locator('.origam-btn__overlay').evaluate(o => parseFloat(getComputedStyle(o).opacity))
        }

        test('default: hover lights the overlay (unchanged)', async ({ page }) => {
            expect(await hoveredOverlayOpacity(page)).toBeGreaterThan(0)
        })

        test('overlay=false: hover leaves the overlay at 0', async ({ page }) => {
            expect(await hoveredOverlayOpacity(page, false)).toBe(0)
        })
    })

    test.describe('text-indent follows the letter-spacing (#1915)', () => {
        const read = async (page: Page, props: IPlaygroundInstance['props']) => {
            const sandbox = await openBench(page, btn({ variant: 'plain', paddingInline: 0, text: 'Telecharger', ...props }))
            const content = sandbox.locator('.origam-btn__content').first()
            await expect(content).toBeVisible({ timeout: 12000 })
            return content.evaluate((el) => {
                const cs = getComputedStyle(el)
                const range = document.createRange()
                range.selectNodeContents(el)
                return { indent: parseFloat(cs.textIndent), ls: parseFloat(cs.letterSpacing) || 0, gap: range.getClientRects()[0].left - el.getBoundingClientRect().left }
            })
        }

        test('default: indent unchanged, equals the default letter-spacing', async ({ page }) => {
            const r = await read(page, {})
            console.log('#1915 default', JSON.stringify(r))
            expect(r.indent).toBeCloseTo(r.ls, 2)
        })

        test('letter-spacing=normal: indent is 0 and the text starts at the content box', async ({ page }) => {
            const r = await read(page, { letterSpacing: 'normal' })
            console.log('#1915 normal', JSON.stringify(r))
            expect(r.indent).toBe(0)
            expect(Math.abs(r.gap)).toBeLessThanOrEqual(0.5)
        })

        test('custom letter-spacing=tight: indent equals it', async ({ page }) => {
            const r = await read(page, { letterSpacing: 'tight' })
            console.log('#1915 tight', JSON.stringify(r))
            expect(r.ls).toBeLessThan(0)
            expect(r.indent).toBeCloseTo(r.ls, 2)
        })
    })
})
