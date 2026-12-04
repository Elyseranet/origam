import { expect, test, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * Consolidated Playwright spec for the Picker + Overlay families (Lots B4 + B5).
 *
 * Components covered: OrigamPicker (base picker shell, grid layout), OrigamPickerTitle
 * (uppercase header sub-component), OrigamOverlay (teleported floating layer),
 * OrigamOverlayScrim (standalone backdrop).
 *
 * None of the stories' Variants pass a `data-cy` to these components, so elements are located
 * structurally (`.origam-picker`, `.origam-picker-title`, `.origam-overlay__content`,
 * `.origam-scrim`, activator buttons by their visible text). The overlay teleports its content
 * to `body > .origam-overlay-container`, still inside the bench document.
 *
 * Migrated from `e2e/picker-overlay.spec.ts` (#1727, L7b): one scene per Variant (named slots
 * as `children` / `slotTexts`), the Hst* controls become `setProps` on the mounted instance,
 * the activator scoped slot + `v-model` of Overlay live in the `test:OverlayHost` fixture and
 * the scrim's toggle state in `test:ScrimHost` (its `click` emits are counted in the DOM, since
 * the Histoire Events tab has no bench equivalent for a fixture's inner component).
 */
const PAD = 'padding: 12px 16px'

const body = (id = 'body', text = 'Body content.') => instance('html:div', { style: PAD }, { id, slotContent: text })

const actions = () => [
    instance('OrigamBtn', { variant: 'text', text: 'Cancel' }, { id: 'cancel' }),
    instance('OrigamBtn', { text: 'Save' }, { id: 'save' })
]

// ════════════════════════════════════════════════════════════════════════════
// OrigamPicker
// ════════════════════════════════════════════════════════════════════════════

const pickerDesign = () => instance('OrigamPicker', { title: 'Picker', bgColor: 'primary' }, {
    id: 'picker',
    children: { default: [body()], actions: actions() }
})

const pickerFunctional = () => instance('OrigamPicker', { title: 'Picker', landscape: false, hideHeader: false }, {
    id: 'picker',
    children: { default: [body()], header: [body('header-zone', 'Header zone')], actions: actions() }
})

const pickerLocator = (page: Page) => page.locator('.origam-picker').first()

test.describe('OrigamPicker', () => {
    test('Default — title prop renders inside .origam-picker__title', async ({ page }) => {
        await openBench(page, pickerDesign())
        const picker = pickerLocator(page)
        await expect(picker).toBeVisible()
        await expect(picker.locator('.origam-picker__title')).toContainText('Picker')
        await expect(picker.locator('.origam-picker__body')).toBeVisible()
    })

    // The `Design` Variant doesn't expose Title as a control: it lives on `Default`.
    test('Title prop — text reflects control state', async ({ page }) => {
        await openBench(page, instance('OrigamPicker', { title: 'Picker', bgColor: 'primary' }, {
            id: 'picker', children: { default: [body()], header: [body('header-zone', 'Header zone')], actions: actions() }
        }))
        await setProps(page, 'picker', { title: 'Pick a date' })
        await expect(pickerLocator(page).locator('.origam-picker__title')).toContainText('Pick a date')
    })

    test('Hide header — toggling hideHeader removes the title region', async ({ page }) => {
        await openBench(page, pickerFunctional())
        const picker = pickerLocator(page)
        await expect(picker).toBeVisible()
        await expect(picker.locator('.origam-picker__title')).toHaveCount(1)

        await setProps(page, 'picker', { hideHeader: true })
        await expect(picker.locator('.origam-picker__title')).toHaveCount(0)
    })

    test('Landscape — modifier class flips the grid layout', async ({ page }) => {
        await openBench(page, pickerFunctional())
        const picker = pickerLocator(page)
        await expect(picker).toBeVisible()
        await expect(picker).not.toHaveClass(/origam-picker--landscape/)

        await setProps(page, 'picker', { landscape: true })
        await expect(picker).toHaveClass(/origam-picker--landscape/)
        await expect(picker.locator('.origam-picker__body')).toBeVisible()
    })

    test('Slot — actions modifier class & buttons render', async ({ page }) => {
        await openBench(page, instance('OrigamPicker', { title: 'With actions' }, { id: 'picker', children: { default: [body()], actions: actions() } }))
        const picker = pickerLocator(page)
        await expect(picker).toHaveClass(/origam-picker--has-actions/)
        await expect(picker.locator('.origam-picker__actions').getByText('Cancel', { exact: true })).toBeVisible()
        await expect(picker.locator('.origam-picker__actions').getByText('Save', { exact: true })).toBeVisible()
        await expect(picker.locator('.origam-picker__actions')).toBeVisible()
    })

    test('Slot — header content renders inside .origam-picker__header', async ({ page }) => {
        await openBench(page, instance('OrigamPicker', { title: 'With header' }, {
            id: 'picker', children: { default: [body()], header: [body('header-zone', 'Custom header content')] }
        }))
        const picker = pickerLocator(page)
        await expect(picker.locator('.origam-picker__header')).toBeVisible()
        await expect(picker.locator('.origam-picker__header')).toContainText('Custom header content')
    })

    test('Slot — title override replaces auto-rendered title', async ({ page }) => {
        await openBench(page, instance('OrigamPicker', {}, {
            id: 'picker',
            children: { default: [body()], title: [instance('OrigamPickerTitle', { tag: 'h2', title: 'Custom title via slot' }, { id: 'slot-title' })] }
        }))
        const slotted = pickerLocator(page).locator('h2').first()
        await expect(slotted).toBeVisible()
        await expect(slotted).toContainText('Custom title via slot')
        // tag prop honoured
        expect(await slotted.evaluate((el) => el.tagName.toLowerCase())).toBe('h2')
    })

    // `bgColor` select actually repaints the picker.
    test('Color — bgColor select actually repaints the picker', async ({ page }) => {
        await openBench(page, pickerDesign())
        const picker = pickerLocator(page)
        await expect(picker).toBeVisible()
        await expect(picker).toHaveClass(/origam--bg-primary/)

        await setProps(page, 'picker', { bgColor: 'danger' })
        await expect(picker).toHaveClass(/origam--bg-danger/)
        expect(await picker.getAttribute('style')).toContain('background-color')
    })

    test('Elevation — select drives a real box-shadow', async ({ page }) => {
        await openBench(page, pickerDesign())
        const picker = pickerLocator(page)
        await expect(picker).toBeVisible()

        await setProps(page, 'picker', { elevation: 16 })
        await expect(picker).toHaveClass(/origam--shadow-lg/)
        await expect.poll(() => picker.evaluate((el) => getComputedStyle(el).boxShadow)).not.toBe('none')
    })

    test('Rounded — select drives the rounded modifier class', async ({ page }) => {
        await openBench(page, pickerDesign())
        const picker = pickerLocator(page)
        await expect(picker).toBeVisible()

        await setProps(page, 'picker', { rounded: 'large' })
        await expect(picker).toHaveClass(/origam-sheet--rounded-large/)
    })

    test('Playground — mounts with composite props', async ({ page }) => {
        await openBench(page, instance('OrigamPicker', { title: 'Picker', bgColor: 'primary' }, {
            id: 'picker', children: { default: [body()], header: [body('header-zone', 'Header zone')], actions: actions() }
        }))
        const picker = pickerLocator(page)
        await expect(picker).toBeVisible()
        await expect(picker).toHaveClass(/origam-picker--has-actions/)
    })
})

// ════════════════════════════════════════════════════════════════════════════
// OrigamPickerTitle
// ════════════════════════════════════════════════════════════════════════════

const tagOf = (page: Page) => page.locator('.origam-picker-title').first().evaluate((el) => el.tagName.toLowerCase())

test.describe('OrigamPickerTitle', () => {
    test('Default — renders the title prop text', async ({ page }) => {
        await openBench(page, instance('OrigamPickerTitle', { title: 'Pick a date', tag: 'div' }, { id: 'title' }))
        const title = page.locator('.origam-picker-title').first()
        await expect(title).toBeVisible()
        await expect(title).toContainText('Pick a date')
        await expect(title).toHaveClass(/origam-picker-title/)
    })

    test('Title prop — reactive update from controls', async ({ page }) => {
        await openBench(page, instance('OrigamPickerTitle', { title: 'Custom title', tag: 'div' }, { id: 'title' }))
        const title = page.locator('.origam-picker-title').first()
        await expect(title).toContainText('Custom title')

        await setProps(page, 'title', { title: 'Reactively updated' })
        await expect(title).toContainText('Reactively updated')
    })

    // The story's Tag HstSelect only offers (none)/button/a/div/span/router-link/nuxt-link, so the
    // Histoire version verified the polymorphic mechanism with `span`. A scene can set any tag:
    // the `h2` case that Histoire could not reach is a real test below.
    test('Tag — polymorphic tag renders a span', async ({ page }) => {
        await openBench(page, instance('OrigamPickerTitle', { title: 'Custom title', tag: 'div' }, { id: 'title' }))
        expect(await tagOf(page)).toBe('div')

        await setProps(page, 'title', { tag: 'span' })
        await expect.poll(() => tagOf(page)).toBe('span')
    })

    test('Tag — polymorphic tag renders an h2', async ({ page }) => {
        await openBench(page, instance('OrigamPickerTitle', { title: 'Custom title', tag: 'div' }, { id: 'title' }))
        expect(await tagOf(page)).toBe('div')

        await setProps(page, 'title', { tag: 'h2' })
        await expect.poll(() => tagOf(page)).toBe('h2')
    })

    test('Slot — default slot replaces the title prop', async ({ page }) => {
        await openBench(page, instance('OrigamPickerTitle', {}, {
            id: 'title',
            slotContent: 'Custom ',
            children: { default: [instance('html:strong', {}, { id: 'rich', slotContent: 'rich' })] }
        }))
        const title = page.locator('.origam-picker-title').first()
        await expect(title).toBeVisible()
        await expect(title.locator('strong')).toHaveText('rich')
    })

    test('Playground — mounts with default tag div', async ({ page }) => {
        await openBench(page, instance('OrigamPickerTitle', { title: 'Pick a date', tag: 'div' }, { id: 'title' }))
        expect(await tagOf(page)).toBe('div')
    })
})

// ════════════════════════════════════════════════════════════════════════════
// OrigamOverlay
// ════════════════════════════════════════════════════════════════════════════

const overlayScene = (label: string, overlayProps: Record<string, unknown>, extra: Record<string, unknown> = {}) =>
    instance('test:OverlayHost', { label, overlayProps, ...extra }, { id: 'overlay' })

const FUNCTIONAL = { persistent: false, disabled: false, contained: false, closeOnBack: true, zIndex: 2000, openOnClick: true }

const content = (page: Page) => page.locator('.origam-overlay__content')

test.describe('OrigamOverlay', () => {
    /**
     * ⛔ REAL BUG — FIXED (was root-caused and left as `test.fixme`, now resolved at the source):
     * the "Default" playground Variant's activator could never open the overlay.
     * `<origam-overlay v-model="playgroundOpen" v-bind="state">` — `v-bind="state"` was declared
     * AFTER the `v-model` and also carried a `modelValue` key (seeded `false`, never written to);
     * Vue resolves conflicting bindings by DECLARATION ORDER, so it overrode the `v-model`-driven
     * prop. Fix: `modelValue` was removed from the playground's state, `v-model` is the sole source
     * of truth. The fixture binds `v-model` and the props without that conflicting key.
     */
    test('Default — activator opens overlay content', async ({ page }) => {
        await openBench(page, overlayScene('Open playground', { scrim: true, persistent: false, disabled: false, contained: false, closeOnBack: true, noClickAnimation: false, eager: false, zIndex: 2000 }))
        const activator = page.getByText('Open playground', { exact: true })
        await expect(activator).toBeVisible()
        // Content not yet visible
        await expect(content(page)).toHaveCount(0)
        await activator.click()
        await expect(content(page)).toBeVisible()
        // Close
        await page.getByText('Close', { exact: true }).click()
        await expect(content(page)).not.toBeVisible()
    })

    test('Scrim — true renders the scrim element', async ({ page }) => {
        await openBench(page, overlayScene('Open (design)', { scrim: true, transition: true }, { content: 'Design variant.' }))
        await page.getByText('Open (design)', { exact: true }).click()
        await expect(content(page)).toBeVisible()
        // Scrim element is rendered (inside the .origam-overlay container)
        await expect(page.locator('.origam-scrim').first()).toBeVisible()
        await page.getByText('Close', { exact: true }).click()
    })

    test('Scrim — initial state true — scrim element is rendered and shows the value', async ({ page }) => {
        await openBench(page, overlayScene('Open (design)', { scrim: true, transition: true }, { content: 'Design variant.' }))
        await page.getByText('Open (design)', { exact: true }).click()
        await expect(content(page)).toBeVisible()
        // With scrim=true (default), .origam-scrim must be present in the DOM
        await expect(page.locator('.origam-scrim').first()).toBeVisible()
        await expect(content(page)).toContainText('Design variant.')
        await page.getByText('Close', { exact: true }).click()
    })

    test('Persistent — outside click does not close overlay', async ({ page }) => {
        await openBench(page, overlayScene('Open (functional)', FUNCTIONAL, { functional: true, content: 'Functional content.' }))
        await setProps(page, 'overlay', { overlayProps: { ...FUNCTIONAL, persistent: true } })
        await page.getByText('Open (functional)', { exact: true }).click()
        await expect(content(page)).toBeVisible()
        // Click on the scrim (outside content)
        const scrim = page.locator('.origam-scrim').first()
        expect(await scrim.count(), 'positive control: a scrim must exist to be clicked, or the test proves nothing').toBeGreaterThan(0)
        await scrim.click({ force: true })
        // Still visible because persistent — long enough for a close to have landed
        await page.waitForTimeout(400)
        await expect(content(page)).toBeVisible()
        // Close via the explicit button
        await page.getByText('Close', { exact: true }).click()
        await expect(content(page)).not.toBeVisible()
    })

    test('Disabled — clicking activator never opens', async ({ page }) => {
        await openBench(page, overlayScene('Open (functional)', FUNCTIONAL, { functional: true, content: 'Functional content.' }))
        await setProps(page, 'overlay', { overlayProps: { ...FUNCTIONAL, disabled: true } })
        await page.getByText('Open (functional)', { exact: true }).click()
        // NEGATIVE assertion: long enough for an open to have landed
        await page.waitForTimeout(400)
        await expect(content(page)).toHaveCount(0)
    })

    test('Contained — overlay scoped to host (--contained class)', async ({ page }) => {
        await openBench(page, overlayScene('Open (functional)', FUNCTIONAL, { functional: true, content: 'Functional content.' }))
        await setProps(page, 'overlay', { overlayProps: { ...FUNCTIONAL, contained: true } })
        await page.getByText('Open (functional)', { exact: true }).click()
        await expect(content(page)).toBeVisible()
        await expect(page.locator('.origam-overlay--contained').first()).toBeVisible()
    })

    test('Z-index — overlay container honours zIndex prop', async ({ page }) => {
        await openBench(page, overlayScene('Open (functional)', FUNCTIONAL, { functional: true, content: 'Functional content.' }))
        await page.getByText('Open (functional)', { exact: true }).click()
        await expect(content(page)).toBeVisible()
        const z = await page.locator('.origam-overlay--active').first().evaluate((el) => getComputedStyle(el).zIndex)
        expect(parseInt(z, 10)).toBeGreaterThanOrEqual(2000)
    })

    test('Playground — composite mounts and toggles', async ({ page }) => {
        await openBench(page, overlayScene('Open playground', { scrim: true, zIndex: 2000 }))
        await page.getByText('Open playground', { exact: true }).click()
        await expect(content(page)).toBeVisible()
        await page.getByText('Close', { exact: true }).click()
    })
})

// ════════════════════════════════════════════════════════════════════════════
// OrigamOverlayScrim
// ════════════════════════════════════════════════════════════════════════════

test.describe('OrigamOverlayScrim', () => {
    test('Default — toggle button mounts and unmounts the scrim', async ({ page }) => {
        await openBench(page, instance('test:ScrimHost', { active: false, scrim: true }, { id: 'scrim' }))
        await expect(page.locator('.origam-scrim')).toHaveCount(0)
        await page.getByText('Toggle scrim', { exact: true }).click()
        await expect(page.locator('.origam-scrim')).toBeVisible()
    })

    test('Active — checkbox mounts the scrim element', async ({ page }) => {
        await openBench(page, instance('test:ScrimHost', { active: false, scrim: true }, { id: 'scrim' }))
        // Initial state active=false → no DOM
        await expect(page.locator('.origam-scrim')).toHaveCount(0)
        await setProps(page, 'scrim', { active: true })
        await expect(page.locator('.origam-scrim')).toBeVisible()
        // the story's trailing <span> reflects the reactive value
        await expect(page.locator('.story-host > span').first()).toContainText('active=true')
    })

    test('Scrim color — primary applies a non-transparent backdrop', async ({ page }) => {
        await openBench(page, instance('OrigamOverlayScrim', { active: true, scrim: true }, { id: 'scrim' }))
        const scrim = page.locator('.origam-scrim').first()
        await expect(scrim).toBeVisible()

        await setProps(page, 'scrim', { scrim: 'primary' })
        await expect.poll(() => scrim.evaluate((el) => getComputedStyle(el).backgroundColor)).toMatch(/rgb/)
        expect(await scrim.evaluate((el) => getComputedStyle(el).backgroundColor)).not.toBe('rgba(0, 0, 0, 0)')
    })

    test('Emits — click closes the scrim and fires the click event', async ({ page }) => {
        await openBench(page, instance('test:ScrimHost', { active: false, scrim: true, label: 'Show scrim' }, { id: 'scrim' }))
        await page.getByText('Show scrim', { exact: true }).click()
        const scrim = page.locator('.origam-scrim').first()
        await expect(scrim).toBeVisible()
        await scrim.click({ force: true })
        await expect(scrim).not.toBeVisible()

        // the scrim's `click` emit fired exactly once
        await expect(page.locator('[data-cy="scrim-click-count"]')).toHaveText('clicks=1')
    })
})
