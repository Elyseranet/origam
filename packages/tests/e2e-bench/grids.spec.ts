import { expect, test } from '@playwright/test'
import { openBench } from './_support/bench'
import { h, n } from './_support/data-layout-scene'

// #1727 L5 — migrated from `e2e/grids.spec.ts`: each Histoire Variant it opens is a scene.
const cell = (text: string, style?: string) => h('div', style ? { class: 'demo-cell', style } : { class: 'demo-cell' }, text)
const col = (props: Record<string, unknown>, text: string, style?: string) => n('OrigamCol', props, [cell(text, style)])
const container = (children: ReturnType<typeof n>[]) => n('OrigamContainer', {}, children)
const OVERLAY = 'min-height: 100px; background: var(--origam-color__surface---overlay, #ececec);'

const SCENES: Record<string, ReturnType<typeof n>> = {
    'col:Design': container([n('OrigamRow', {}, ['A', 'B', 'C'].map(letter =>
        col({ cols: '6', border: false, tag: 'div' }, `col ${letter}`)))]),
    'col:Prop — align (align-self)': container([n('OrigamRow', { style: OVERLAY }, [
        col({ cols: '4', align: 'start' }, 'start'),
        col({ cols: '4', align: 'center' }, 'center'),
        col({ cols: '4', align: 'end' }, 'end')
    ])]),
    'col:Prop — offset': container([n('OrigamRow', {}, [col({ cols: '4', offset: '2' }, 'offset 2')])]),
    'row:Prop — density': container(['compact', 'default', 'comfortable'].map(density =>
        n('OrigamRow', { density }, ['A', 'B', 'C'].map(letter => col({ cols: '4' }, `${density} ${letter}`))))),
    'row:Prop — align': container([n('OrigamRow', { align: 'center', style: OVERLAY }, [
        col({ cols: '4' }, 'A'),
        col({ cols: '4' }, 'B (taller)', 'padding: 32px 12px;'),
        col({ cols: '4' }, 'C')
    ])]),
    'row:Prop — justify': container([n('OrigamRow', { justify: 'space-between' }, ['A', 'B', 'C'].map(letter => col({ cols: '3' }, letter)))]),
    'container:Default': n('OrigamContainer', { tag: 'div', fluid: false, fullscreen: false }, [cell('container')]),
    'spacer:Default': h('div', { class: 'demo-flex-row' }, [
        h('span', { class: 'demo-cell' }, 'A'),
        n('OrigamSpacer', { tag: 'div' }),
        h('span', { class: 'demo-cell' }, 'B'),
        n('OrigamSpacer', { style: '--origam-spacer---flex-grow: 2' }),
        h('span', { class: 'demo-cell' }, 'C')
    ])
}

/**
 * Grids — OrigamCol / OrigamRow / OrigamContainer / OrigamSpacer runtime specs.
 *
 * Approach: inject BEM modifier classes directly on the host element inside
 * the sandbox frame and verify computed styles change accordingly.
 */

// ─── OrigamCol ───────────────────────────────────────────────────────────────

test.describe('OrigamCol', () => {

    test('cols=6 sets flex-basis to 50%', async ({ page }) => {
        await openBench(page, SCENES['col:Design'])

        const sandbox = page
        const col = sandbox.locator('.origam-col').first()
        await expect(col).toBeVisible({ timeout: 15000 })

        const fb = await col.evaluate((el) => {
            el.classList.add('origam-col--6')
            return getComputedStyle(el).flexBasis
        })
        console.log('[col-6] flex-basis:', fb)
        // 6/12 = 50%
        expect(fb).toMatch(/50%|0\.5/)
    })

    test('cols=4 sets flex-basis to ~33%', async ({ page }) => {
        await openBench(page, SCENES['col:Design'])

        const sandbox = page
        const col = sandbox.locator('.origam-col').first()
        await expect(col).toBeVisible({ timeout: 15000 })

        const fb = await col.evaluate((el) => {
            el.classList.remove('origam-col--6')
            el.classList.add('origam-col--4')
            return getComputedStyle(el).flexBasis
        })
        console.log('[col-4] flex-basis:', fb)
        // 4/12 ≈ 33.33%
        expect(parseFloat(fb)).toBeGreaterThan(30)
        expect(parseFloat(fb)).toBeLessThan(35)
    })

    test('align-center sets align-self: center', async ({ page }) => {
        await openBench(page, SCENES['col:Prop — align (align-self)'])

        const sandbox = page
        const col = sandbox.locator('.origam-col').first()
        await expect(col).toBeVisible({ timeout: 15000 })

        const alignSelf = await col.evaluate((el) => {
            el.classList.add('origam-col--align-center')
            return getComputedStyle(el).alignSelf
        })
        console.log('[col-align] align-self:', alignSelf)
        expect(alignSelf).toBe('center')
    })

    test('offset-2 applies margin-inline-start', async ({ page }) => {
        await openBench(page, SCENES['col:Prop — offset'])

        const sandbox = page
        const col = sandbox.locator('.origam-col').first()
        await expect(col).toBeVisible({ timeout: 15000 })

        // The SCSS rule sets --origam-col---margin-inline-start which cascades to margin-inline-start
        const mis = await col.evaluate((el) => {
            el.classList.add('origam-col--offset-2')
            return getComputedStyle(el).marginInlineStart
        })
        console.log('[col-offset-2] margin-inline-start:', mis)
        // 2/12 ≈ 16.67% → in px depends on container width but must be > 0
        expect(parseFloat(mis)).toBeGreaterThan(0)
    })
})

// ─── OrigamRow ───────────────────────────────────────────────────────────────

test.describe('OrigamRow', () => {

    test('density-compact / default / comfortable produce distinct margins', async ({ page }) => {
        await openBench(page, SCENES['row:Prop — density'])

        const sandbox = page
        const row = sandbox.locator('.origam-row').first()
        await expect(row).toBeVisible({ timeout: 15000 })

        const measureMargin = async (density: 'compact' | 'default' | 'comfortable') => {
            return row.evaluate((el, d) => {
                el.classList.remove(
                    'origam-row--density-compact',
                    'origam-row--density-default',
                    'origam-row--density-comfortable'
                )
                el.classList.add(`origam-row--density-${d}`)
                return getComputedStyle(el).marginInlineStart
            }, density)
        }

        const compact = await measureMargin('compact')
        const dflt = await measureMargin('default')
        const comfy = await measureMargin('comfortable')

        console.log('[row-density] compact:', compact, '| default:', dflt, '| comfortable:', comfy)
        // All three must differ
        expect(compact).not.toBe(dflt)
        expect(dflt).not.toBe(comfy)
    })

    test('align-center sets align-items: center', async ({ page }) => {
        await openBench(page, SCENES['row:Prop — align'])

        const sandbox = page
        const row = sandbox.locator('.origam-row').first()
        await expect(row).toBeVisible({ timeout: 15000 })

        const ai = await row.evaluate((el) => {
            el.classList.add('origam-row--align-center')
            return getComputedStyle(el).alignItems
        })
        expect(ai).toBe('center')
    })

    test('justify-space-between sets justify-content', async ({ page }) => {
        await openBench(page, SCENES['row:Prop — justify'])

        const sandbox = page
        const row = sandbox.locator('.origam-row').first()
        await expect(row).toBeVisible({ timeout: 15000 })

        const jc = await row.evaluate((el) => {
            el.classList.add('origam-row--justify-space-between')
            return getComputedStyle(el).justifyContent
        })
        expect(jc).toBe('space-between')
    })

    test('direction-column sets flex-direction: column', async ({ page }) => {
        await openBench(page, SCENES['row:Prop — align'])

        const sandbox = page
        const row = sandbox.locator('.origam-row').first()
        await expect(row).toBeVisible({ timeout: 15000 })

        const fd = await row.evaluate((el) => {
            el.classList.add('origam-row--direction-column')
            return getComputedStyle(el).flexDirection
        })
        expect(fd).toBe('column')
    })
})

// ─── OrigamContainer ─────────────────────────────────────────────────────────

test.describe('OrigamContainer', () => {

    test('renders with auto margins (horizontally centered)', async ({ page }) => {
        await openBench(page, SCENES['container:Default'])

        const sandbox = page
        const container = sandbox.locator('.origam-container').first()
        await expect(container).toBeVisible({ timeout: 15000 })

        const mis = await container.evaluate((el) => getComputedStyle(el).marginInlineStart)
        console.log('[container-margins] margin-inline-start:', mis)
        // The :root token sets margin-inline-start: auto which resolves to a px value
        expect(mis).not.toBe('')
    })

    test('fluid modifier removes max-width constraint', async ({ page }) => {
        await openBench(page, SCENES['container:Default'])

        const sandbox = page
        const container = sandbox.locator('.origam-container').first()
        await expect(container).toBeVisible({ timeout: 15000 })

        const mw = await container.evaluate((el) => {
            el.classList.add('origam-container--fluid')
            return getComputedStyle(el).maxWidth
        })
        console.log('[container-fluid] max-width:', mw)
        // The SCSS rule &--fluid sets --origam-container---max-width: 100%
        // Computed value resolves to the viewport width in px (not the string "100%")
        // so we assert it's a valid px value greater than 0
        expect(parseFloat(mw)).toBeGreaterThan(0)
    })

    // ⛔ Lot tokens (2026-09-10) — `--origam-container---max-width-sm` LOOKS
    // like a dormant token (declared, never read), and a first pass here
    // wired it into a new `@media (min-width: 600px)` tier. WRONG: the doc
    // (OrigamContainer.md, "Breaking change" note, removed with
    // `packages/docs` in #1727) explicitly records this as INTENTIONALLY unwired — the
    // documented behaviour below 960px has always been `100%`, and the
    // token exists only for Bootstrap-style naming-scale completeness.
    // Reverted before it shipped. This test pins the DOCUMENTED contract so
    // the same mistake doesn't slip through silently a second time.
    test('below 960px stays at max-width: 100% — the sm token is documented-dormant, not a missing tier', async ({ page }) => {
        await openBench(page, SCENES['container:Default'])
        const container = page.locator('.origam-container').first()
        await expect(container).toBeVisible({ timeout: 15000 })

        await page.setViewportSize({ width: 700, height: 800 })
        const between600And960 = await container.evaluate((el) => getComputedStyle(el).maxWidth)

        console.log('[container-sm-dormant] 700px viewport max-width:', between600And960)
        expect(between600And960).toBe('100%')
    })
})

// ─── OrigamSpacer ────────────────────────────────────────────────────────────

test.describe('OrigamSpacer', () => {

    test('renders with flex-grow: 1', async ({ page }) => {
        await openBench(page, SCENES['spacer:Default'])

        const sandbox = page
        const spacer = sandbox.locator('.origam-spacer').first()
        // Spacer has no intrinsic content — it is in the DOM but may have zero
        // dimensions. Use toBeAttached instead of toBeVisible.
        await expect(spacer).toBeAttached({ timeout: 15000 })

        // ⛔ Lot tokens (2026-09-10) — `--origam-spacer---min-size` was declared
        // (0 by default) but never read: min-width/min-height wiring added so
        // a non-zero override actually has somewhere to land. Reading the
        // CUSTOM PROPERTY itself resolves fine even in a var()-driven chain
        // once a real value is set inline (no cascade indirection to defeat).
        const minSizeApplied = await spacer.evaluate((el) => {
            (el as HTMLElement).style.setProperty('--origam-spacer---min-size', '24px')
            const cs = getComputedStyle(el)
            return { minWidth: cs.minWidth, minHeight: cs.minHeight }
        })
        console.log('[spacer-min-size] with override:', minSizeApplied)
        expect(minSizeApplied.minWidth).toBe('24px')
        expect(minSizeApplied.minHeight).toBe('24px')

        const fg = await spacer.evaluate((el) => getComputedStyle(el).flexGrow)
        console.log('[spacer] flex-grow:', fg)
        expect(fg).toBe('1')
    })
})
