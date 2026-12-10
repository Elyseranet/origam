import { expect, test } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'
import { h, n } from './_support/data-layout-scene'

/**
 * OrigamMediaScrubber — runtime probes for the headless scrubber primitive:
 * pointer + keyboard pipeline, ARIA contract, the `buffered` channel, and
 * the `disabled` short-circuit.
 *
 * ─── HISTORY: why these 11 tests slept, and how they were woken ──────────────
 * They were written against a story that did not exist, from a blueprint whose
 * Variant titles ("Variant — keyboard / a11y", "Variant — orientation
 * (horizontal / vertical)", …) contradicted the canonical story structure the
 * repo mandates (Design · State · Functional · Events - {name} · Slots -
 * {Name} · Default last). Building the story to the blueprint would have
 * produced a non-canonical story that a later canonicalisation pass would
 * rename — re-breaking these very tests.
 *
 * The story was therefore written CANONICAL, and these tests were retargeted
 * by INTENTION rather than by renaming: each one now navigates to the Variant
 * that actually exercises the behaviour it asserts.
 *
 *   role / tabindex / aria-valuenow / thumb position → "Default" (playground,
 *     pinned modelValue=30, min=0, max=100, horizontal)
 *   keyboard, pointer-seek, buffered, disabled       → "Functional"
 *     (pinned modelValue=50, min=0, max=200, step=1, buffered=140)
 *   vertical axis + hover tooltip                    → "Design"
 *     (pinned modelValue=30, min=0, max=100, showHoverTooltip=true,
 *      formatHoverTooltip = v => `${Math.round(v)}%`)
 *
 * Two assertions were STRENGTHENED while retargeting, because as written they
 * would have gone green without exercising anything:
 *
 *   - the keyboard tests pressed keys on `sandbox.locator('body')`, and
 *     Playwright's `locator.press()` focuses its target first — so the
 *     preceding `host.focus()` was undone and the key never reached the
 *     scrubber. They now focus the host and press via `page.keyboard`.
 *   - "ignores keyboard ArrowRight when disabled" pressed on `body` too, so it
 *     passed for the trivial reason that nothing was focused, not because the
 *     `if (props.disabled) return` guard held. It now focuses the disabled
 *     host explicitly, which is the only way to reach that guard.
 * ─────────────────────────────────────────────────────────────────────────────
 */
// #1727 L5b — migrated from `e2e/media-scrubber.spec.ts` (its tooltip test moved at L0, see
// `media-scrubber-format.spec.ts`). Each Histoire Variant the spec opens is a scene. The story binds a local
// `v-model`, so the scrubber is the `test:MediaScrubberModel` fixture (it owns the model, seeded from
// `modelValue`); the `Hst` "Disabled" checkbox becomes a `setProps` on the instance `scrubber`.
const shell = (inner: ReturnType<typeof n>) => h('div', { style: 'display: flex; align-items: flex-start; gap: 32px; padding: 24px;' }, [inner])

const SCENES = {
    // Default (playground): pinned modelValue 30, min 0, max 100, horizontal, in the story's 320px column.
    Default: shell(h('div', { style: 'width: 320px;' }, [
        instance('test:MediaScrubberModel', { modelValue: 30, min: 0, max: 100, step: 0, orientation: 'horizontal', color: 'primary', disabled: false, showThumbOnHoverOnly: false, showHoverTooltip: false, ariaLabel: 'Playground scrubber', 'data-cy': 'media-scrubber-default-host' }, { id: 'scrubber' })
    ])),
    // Functional: pinned modelValue 50, min 0, max 200, step 1, buffered 140.
    Functional: shell(h('div', { style: 'width: 320px;' }, [
        instance('test:MediaScrubberModel', { modelValue: 50, min: 0, max: 200, step: 1, buffered: 140, disabled: false, color: 'primary', 'aria-label': 'Playback position', 'data-cy': 'media-scrubber-functional-host' }, { id: 'scrubber' })
    ])),
    // Design: the vertical scrubber (the horizontal one only differs by its tooltip, which moved at L0).
    Design: shell(h('div', { style: 'height: 160px;' }, [
        instance('test:MediaScrubberModel', { modelValue: 30, min: 0, max: 100, orientation: 'vertical', color: 'primary', showThumbOnHoverOnly: false, 'aria-label': 'Level (vertical)', 'data-cy': 'media-scrubber-design-vertical' }, { id: 'scrubber' })
    ]))
}
test.describe('OrigamMediaScrubber — Default (mount + ARIA)', () => {
    test('mounts the primitive with role="slider"', async ({ page }) => {
        await openBench(page, SCENES.Default)
        const sandbox = page

        const host = sandbox.locator('[data-cy="media-scrubber-default-host"]').first()
        await expect(host).toBeVisible({ timeout: 8000 })
        await expect(host).toHaveAttribute('role', 'slider')
        await expect(host).toHaveAttribute('tabindex', '0')
    })

    test('aria-valuenow reflects the initial modelValue', async ({ page }) => {
        await openBench(page, SCENES.Default)
        const sandbox = page
        const host = sandbox.locator('[data-cy="media-scrubber-default-host"]').first()
        await expect(host).toHaveAttribute('aria-valuenow', '30')
    })

    test('paints the thumb at the expected % position', async ({ page }) => {
        await openBench(page, SCENES.Default)
        const sandbox = page
        const thumb = sandbox.locator('[data-cy="media-scrubber-default-host"] .origam-media-scrubber__thumb').first()
        await expect(thumb).toBeAttached({ timeout: 8000 })
        const style = await thumb.getAttribute('style')
        expect(style).toMatch(/left:\s*30%/)
    })
})

test.describe('OrigamMediaScrubber — Keyboard (horizontal)', () => {
    test('ArrowRight increases aria-valuenow', async ({ page }) => {
        await openBench(page, SCENES.Functional)
        const sandbox = page
        const host = sandbox.locator('[data-cy="media-scrubber-functional-host"]').first()
        await expect(host).toBeVisible({ timeout: 8000 })

        const before = Number(await host.getAttribute('aria-valuenow'))
        await host.focus()
        await page.keyboard.press('ArrowRight')
        await page.waitForTimeout(120)
        const after = Number(await host.getAttribute('aria-valuenow'))
        expect(after).toBeGreaterThan(before)
    })

    test('Home jumps to min, End jumps to max', async ({ page }) => {
        await openBench(page, SCENES.Functional)
        const sandbox = page
        const host = sandbox.locator('[data-cy="media-scrubber-functional-host"]').first()
        await expect(host).toBeVisible({ timeout: 8000 })
        await host.focus()

        await page.keyboard.press('End')
        await page.waitForTimeout(120)
        expect(Number(await host.getAttribute('aria-valuenow'))).toBe(200)

        await page.keyboard.press('Home')
        await page.waitForTimeout(120)
        expect(Number(await host.getAttribute('aria-valuenow'))).toBe(0)
    })
})

test.describe('OrigamMediaScrubber — Keyboard (vertical)', () => {
    test('ArrowUp increases aria-valuenow on vertical orientation', async ({ page }) => {
        await openBench(page, SCENES.Design)
        const sandbox = page
        const vertical = sandbox.locator('[data-cy="media-scrubber-design-vertical"]').first()
        await expect(vertical).toBeVisible({ timeout: 8000 })
        await expect(vertical).toHaveAttribute('aria-orientation', 'vertical')

        const before = Number(await vertical.getAttribute('aria-valuenow'))
        await vertical.focus()
        await page.keyboard.press('ArrowUp')
        await page.waitForTimeout(120)
        const after = Number(await vertical.getAttribute('aria-valuenow'))
        expect(after).toBeGreaterThan(before)
    })
})

test.describe('OrigamMediaScrubber — Pointer (click to seek)', () => {
    test('pointerdown on the track moves the thumb to the click position', async ({ page }) => {
        await openBench(page, SCENES.Functional)
        const sandbox = page
        const host = sandbox.locator('[data-cy="media-scrubber-functional-host"]').first()
        await expect(host).toBeVisible({ timeout: 8000 })

        const box = await host.boundingBox()
        if (!box) throw new Error('Scrubber not measurable')
        const targetX = box.x + box.width * 0.8
        const targetY = box.y + box.height / 2
        await page.mouse.move(targetX, targetY)
        await page.mouse.down()
        await page.mouse.up()
        await page.waitForTimeout(150)

        const after = Number(await host.getAttribute('aria-valuenow'))
        expect(after).toBeGreaterThan(50)
    })
})

test.describe('OrigamMediaScrubber — buffered prop', () => {
    test('renders the __buffer bar with the correct width', async ({ page }) => {
        await openBench(page, SCENES.Functional)
        const sandbox = page
        const buffer = sandbox.locator('[data-cy="media-scrubber-functional-host"] .origam-media-scrubber__buffer').first()
        await expect(buffer).toBeAttached({ timeout: 8000 })
        const style = await buffer.getAttribute('style')
        expect(style).toMatch(/width:\s*70%/)
    })
})

// Tooltip (function prop `formatHoverTooltip`) migrated to the bench: e2e-bench/media-scrubber-format.spec.ts (#1727)

test.describe('OrigamMediaScrubber — disabled flag', () => {
    test('drops tabindex to -1 when disabled', async ({ page }) => {
        await openBench(page, SCENES.Functional)
        const sandbox = page

        await setProps(page, 'scrubber', { disabled: true })

        const host = sandbox.locator('[data-cy="media-scrubber-functional-host"]').first()
        await expect(host).toHaveAttribute('tabindex', '-1')
        await expect(host).toHaveAttribute('aria-disabled', 'true')
    })

    test('ignores keyboard ArrowRight when disabled', async ({ page }) => {
        await openBench(page, SCENES.Functional)
        const sandbox = page

        const host = sandbox.locator('[data-cy="media-scrubber-functional-host"]').first()
        await expect(host).toBeVisible({ timeout: 8000 })

        // Focus BEFORE disabling: the guard under test is the `if
        // (props.disabled) return` at the top of `onKeyDown`, and it is only
        // reachable when the key event actually lands on the host.
        await host.focus()

        await setProps(page, 'scrubber', { disabled: true })

        await host.focus()
        const before = Number(await host.getAttribute('aria-valuenow'))
        await page.keyboard.press('ArrowRight')
        await page.waitForTimeout(120)
        const after = Number(await host.getAttribute('aria-valuenow'))
        expect(after).toBe(before)
    })
})

// #607 / #598 — the fill colour has ONE channel, `--origam-media-scrubber---color`. The scoped block used to
// re-declare `---primary` from it on the root element, a second public name that a theme could not reach.
// Real browser: jsdom never resolves var().
test.describe('OrigamMediaScrubber — colour channel', () => {
    test('---color paints the progress bar and the thumb; the retired ---primary does not', async ({ page }) => {
        await openBench(page, SCENES.Default)
        const host = page.locator('[data-cy="media-scrubber-default-host"]').first()
        await expect(host).toBeVisible({ timeout: 8000 })

        const measured = await host.evaluate((el) => {
            const fill = el.querySelector('.origam-media-scrubber__progress') as HTMLElement
            const thumb = el.querySelector('.origam-media-scrubber__thumb') as HTMLElement
            const read = () => ({ progress: getComputedStyle(fill).backgroundColor, thumb: getComputedStyle(thumb).backgroundColor })
            el.style.setProperty('--origam-media-scrubber---primary', 'rgb(9, 99, 199)')
            const legacy = read()
            el.style.removeProperty('--origam-media-scrubber---primary')
            el.style.setProperty('--origam-media-scrubber---color', 'rgb(5, 55, 105)')
            return { legacy, current: read() }
        })

        expect(measured.legacy.progress, JSON.stringify(measured)).not.toBe('rgb(9, 99, 199)')
        expect(measured.legacy.thumb, JSON.stringify(measured)).not.toBe('rgb(9, 99, 199)')
        expect(measured.current.progress, JSON.stringify(measured)).toBe('rgb(5, 55, 105)')
        expect(measured.current.thumb, JSON.stringify(measured)).toBe('rgb(5, 55, 105)')
    })
})
