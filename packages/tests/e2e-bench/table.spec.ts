import { expect, test } from '@playwright/test'
import { openBench } from './_support/bench'
import { h, n } from './_support/data-layout-scene'

/**
 * OrigamTable — runtime behaviour specs.
 *
 * Pattern canonique : navigation directe par variantId (cf. btn.spec.ts).
 * JAMAIS networkidle (Histoire garde un WS HMR ouvert → timeout garanti).
 *
 * Variants OrigamTable (0-based):
 *   0  → Design
 *   1  → State
 *   2  → Functional
 *   3  → Events - update:hover
 *   4  → Slots - Default
 *   5  → Slots - Top
 *   6  → Slots - Bottom
 *   7  → Slots - Wrapper
 *   8  → Default (playground)
 *
 * Covers: density cell-padding, fixed-header sticky positioning,
 * rounded border-radius.
 */

/*
 * #1727 L5 — migrated from `e2e/table.spec.ts`. Variant 0 (Design) and
 * variant 2 (Functional) are the two the spec opens.
 */
const head = h('thead', {}, [h('tr', {}, [h('th', {}, 'Name'), h('th', {}, 'Email')])])

// Design: three fixed rows, no prop set.
const DESIGN = n('OrigamTable', {}, [
    head,
    h('tbody', {}, [
        h('tr', {}, [h('td', {}, 'Ada Lovelace'), h('td', {}, 'ada@example.com')]),
        h('tr', {}, [h('td', {}, 'Linus Torvalds'), h('td', {}, 'linus@example.com')]),
        h('tr', {}, [h('td', {}, 'Grace Hopper'), h('td', {}, 'grace@example.com')])
    ])
])

// Functional: init { tag: 'div', fixedHeader: false, fixedFooter: false, captionVisible: false }, `border`, 8 rows.
const FUNCTIONAL = n('OrigamTable', { tag: 'div', fixedHeader: false, fixedFooter: false, captionVisible: false, border: true }, [
    head,
    h('tbody', {}, Array.from({ length: 8 }, (_, i) =>
        h('tr', {}, [h('td', {}, `User ${i + 1}`), h('td', {}, `user${i + 1}@example.com`)])))
])

const SCENES: Record<number, typeof DESIGN> = { 0: DESIGN, 2: FUNCTIONAL }

test.describe('OrigamTable density', () => {
    test.setTimeout(45000)

    test('compact / default / comfortable produce different cell padding', async ({ page }) => {
        // Design variant (0) has a table with density support.
        await openBench(page, SCENES[0])

        const sandbox = page
        const table = sandbox.locator('.origam-table').first()
        await expect(table).toBeVisible({ timeout: 12000 })

        // Force each density via the host's class API directly. This sidesteps
        // the Histoire HstSelect dropdown (custom DOM, painful to drive) and
        // exercises the SCSS rules `&--density-{name}`.
        const measure = async (density: 'compact' | 'default' | 'comfortable') => {
            return table.evaluate((el, density) => {
                el.classList.remove(
                    'origam-table--density-compact',
                    'origam-table--density-default',
                    'origam-table--density-comfortable'
                )
                el.classList.add(`origam-table--density-${density}`)
                const cell = el.querySelector('td') as HTMLElement | null
                const header = el.querySelector('th') as HTMLElement | null
                return {
                    cellPadding: cell ? getComputedStyle(cell).padding : null,
                    headerPadding: header ? getComputedStyle(header).padding : null,
                }
            }, density)
        }

        const compact = await measure('compact')
        const dflt = await measure('default')
        const comfy = await measure('comfortable')

        console.log('[density] compact:    ', compact)
        console.log('[density] default:    ', dflt)
        console.log('[density] comfortable:', comfy)

        // Must produce three distinct paddings.
        expect(compact.cellPadding).not.toBe(dflt.cellPadding)
        expect(dflt.cellPadding).not.toBe(comfy.cellPadding)
        expect(compact.cellPadding).not.toBe(comfy.cellPadding)

        // Sanity check the actual numbers (block padding 6/12/18).
        expect(compact.cellPadding).toContain('6px')
        expect(dflt.cellPadding).toContain('12px')
        expect(comfy.cellPadding).toContain('18px')
    })
})

test.describe('OrigamTable fixed-header', () => {
    test.setTimeout(45000)

    test('fixed-header class makes thead sticky', async ({ page }) => {
        // Functional variant (2) exposes the fixedHeader prop.
        await openBench(page, SCENES[2])

        const sandbox = page
        const table = sandbox.locator('.origam-table').first()
        await expect(table).toBeVisible({ timeout: 12000 })

        const thPosition = await table.evaluate((el) => {
            el.classList.add('origam-table--fixed-header')
            const th = el.querySelector('th') as HTMLElement | null
            return th ? getComputedStyle(th).position : null
        })
        console.log('[table-fixed-header] th position:', thPosition)
        expect(thPosition).toBe('sticky')
    })

    test('wrapper overflow-y is auto when fixed-header is active', async ({ page }) => {
        await openBench(page, SCENES[2])

        const sandbox = page
        const table = sandbox.locator('.origam-table').first()
        await expect(table).toBeVisible({ timeout: 12000 })

        const wrapperOverflow = await table.evaluate((el) => {
            el.classList.add('origam-table--fixed-header')
            const wrapper = el.querySelector('.origam-table__wrapper') as HTMLElement | null
            return wrapper ? getComputedStyle(wrapper).overflowY : null
        })
        console.log('[table-fixed-header] wrapper overflow-y:', wrapperOverflow)
        expect(wrapperOverflow).toBe('auto')
    })
})

test.describe('OrigamTable visual variants', () => {
    test.setTimeout(45000)

    test('rounded class applies border-radius', async ({ page }) => {
        await openBench(page, SCENES[2])

        const sandbox = page
        const table = sandbox.locator('.origam-table').first()
        await expect(table).toBeVisible({ timeout: 12000 })

        const br = await table.evaluate((el) => {
            el.classList.add('origam-table--rounded')
            return getComputedStyle(el).borderRadius
        })
        console.log('[table-rounded] border-radius:', br)
        expect(parseFloat(br)).toBeGreaterThan(0)
    })
})

test.describe('OrigamTable row separator side (#1262)', () => {
    test.setTimeout(45000)

    test('default keeps the rule under each cell; tokens move it above', async ({ page }) => {
        await openBench(page, SCENES[0])
        const sandbox = page
        const table = sandbox.locator('.origam-table').first()
        await expect(table).toBeVisible({ timeout: 12000 })

        // Pose du jeton ET mesure dans un seul evaluate, sur un <td> deja rendu.
        const read = (tokens: Record<string, string>) => table.evaluate((el, tokens) => {
            const td = el.querySelector('td') as HTMLElement
            for (const [k, v] of Object.entries(tokens)) el.style.setProperty(k, v)
            const cs = getComputedStyle(td)
            const r = { top: cs.borderTopWidth, bottom: cs.borderBottomWidth }
            for (const k of Object.keys(tokens)) el.style.removeProperty(k)
            return r
        }, tokens)

        expect(await read({})).toEqual({ top: '0px', bottom: '1px' })
        expect(await read({
            '--origam-table__cell---border-top-width': '1px',
            '--origam-table__cell---border-bottom-width': '0px',
        })).toEqual({ top: '1px', bottom: '0px' })
    })
})

// #1549 — the scroll container is keyboard-focusable only when the content overflows.
test.describe('OrigamTable keyboard scrolling (#1549)', () => {
    test.setTimeout(45000)

    const wide = (props: Record<string, unknown>) => n('OrigamTable', props, [
        h('tbody', {}, [h('tr', {}, Array.from({ length: 8 }, (_, i) => h('td', { style: 'min-width: 200px' }, `Cell ${i}`)))])
    ], { id: 'tbl' })
    const attrs = (page: import('@playwright/test').Page) => page.locator('.origam-table__wrapper').first().evaluate((el) => ({
        tabindex: el.getAttribute('tabindex'), role: el.getAttribute('role'), label: el.getAttribute('aria-label'), labelledby: el.getAttribute('aria-labelledby'),
        scrolls: el.scrollWidth > el.clientWidth
    }))

    test('overflowing: tabindex + named region; fits: no tab stop', async ({ page }) => {
        await page.setViewportSize({ width: 600, height: 500 })
        await openBench(page, wide({ scrollableLabel: 'Providers comparison', style: 'width: 400px' }))
        await expect(page.locator('.origam-table__wrapper').first()).toBeVisible({ timeout: 12000 })
        await expect.poll(() => attrs(page)).toMatchObject({ scrolls: true, tabindex: '0', role: 'region', label: 'Providers comparison' })

        await openBench(page, n('OrigamTable', { scrollableLabel: 'Small' }, [h('tbody', {}, [h('tr', {}, [h('td', {}, 'one')])])]))
        await expect(page.locator('.origam-table__wrapper').first()).toBeVisible({ timeout: 12000 })
        expect(await attrs(page)).toMatchObject({ scrolls: false, tabindex: null, role: null, label: null })
    })

    test('overflowing without a label falls back to the caption, and is keyboard scrollable', async ({ page }) => {
        await page.setViewportSize({ width: 600, height: 500 })
        await openBench(page, wide({ caption: 'Wide table', style: 'width: 400px' }))
        await expect(page.locator('.origam-table__wrapper').first()).toBeVisible({ timeout: 12000 })
        await expect.poll(() => attrs(page)).toMatchObject({ tabindex: '0', role: 'region' })
        expect((await attrs(page)).labelledby).toMatch(/-caption$/)
        await expect(page.locator('.origam-table__caption')).toHaveAttribute('id', /-caption$/)

        await page.locator('.origam-table__wrapper').focus()
        await page.keyboard.press('ArrowRight')
        await expect.poll(() => page.locator('.origam-table__wrapper').evaluate((el) => el.scrollLeft)).toBeGreaterThan(0)
    })
})
