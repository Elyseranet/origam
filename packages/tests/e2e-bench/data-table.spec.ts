import { expect, test, type Page } from '@playwright/test'
import { openBench } from './_support/bench'
import { h, n } from './_support/data-layout-scene'
import { HEADERS, ITEMS, SKELETON_HEADERS, SORTABLE_HEADERS } from './_support/data-table-data'

// #1727 L5b — migrated from `e2e/data-table.spec.ts`: each Histoire Variant the spec opens is a scene.
const TABLE = (props: Record<string, unknown> = {}, content?: Record<string, ReturnType<typeof n>[]>) =>
    n('OrigamDataTable', { headers: HEADERS, items: ITEMS, ...props }, content)
// the `Prop — search` / playground Variants: a search field above the table
const WITH_SEARCH = () => [
    n('OrigamTextField', { label: 'Search', clearable: true, style: 'max-width: 320px; margin-bottom: 12px;' }),
    TABLE()
]

test.describe('OrigamDataTable', () => {
    test('Basic variant — table renders with header and body', async ({ page }) => {
        await openBench(page, TABLE({ headers: SORTABLE_HEADERS }))

        await expect(page.locator('.origam-data-table').first()).toBeVisible({ timeout: 5000 })
        await expect(page.locator('thead').first()).toBeVisible({ timeout: 5000 })
        await expect(page.locator('tbody').first()).toBeVisible({ timeout: 5000 })
    })

    test('Basic variant — column headers are rendered', async ({ page }) => {
        await openBench(page, TABLE({ headers: SORTABLE_HEADERS }))

        await expect(page.getByText('First name')).toBeVisible({ timeout: 5000 })
        await expect(page.getByText('Last name')).toBeVisible({ timeout: 5000 })
    })

    test('Basic variant — item data is rendered', async ({ page }) => {
        await openBench(page, TABLE({ headers: SORTABLE_HEADERS }))

        await expect(page.getByText('Alice')).toBeVisible({ timeout: 5000 })
    })

    test('Sorting variant — table renders with sortable columns', async ({ page }) => {
        await openBench(page, TABLE({ headers: SORTABLE_HEADERS }))

        await expect(page.locator('.origam-data-table').first()).toBeVisible({ timeout: 5000 })
    })

    test('Pagination variant — footer pagination is present', async ({ page }) => {
        await openBench(page, TABLE({ itemsPerPage: 2 }))

        await expect(page.locator('.origam-data-table').first()).toBeVisible({ timeout: 5000 })
    })

    test('Selection variant — checkbox column is present', async ({ page }) => {
        await openBench(page, TABLE({ showSelect: true, itemValue: 'id' }))

        await expect(page.locator('input[type="checkbox"]').first()).toBeAttached({ timeout: 5000 })
    })

    /*
     * ⛔ Le test ci-dessus n'assertait QUE la présence de la colonne — jamais
     * qu'un clic la fait basculer. C'est cet angle mort qui a laissé passer
     * #439 : `withModifiers(fn, ['stop'])` appelé comme instruction nue,
     * retour jeté, `toggleSelect` jamais invoqué. Le tableau se rendait
     * parfaitement, la colonne de cases était là, et cocher une ligne ne
     * faisait rien. Les deux tests qui suivent cliquent et mesurent l'état.
     */
    test('Selection variant — cocher une ligne bascule aria-selected', async ({ page }) => {
        await openBench(page, TABLE({ showSelect: true, itemValue: 'id' }))

        const row = page.locator('tbody tr.origam-data-table-row').first()
        await expect(row).toBeVisible({ timeout: 5000 })
        await expect(row).toHaveAttribute('aria-selected', 'false', { timeout: 5000 })

        await row.locator('.origam-data-table-row__column--select-row input[type="checkbox"]').click()

        await expect(row).toHaveAttribute('aria-selected', 'true', { timeout: 5000 })
    })

    test('Expand variant — déployer une ligne bascule aria-expanded', async ({ page }) => {
        await openBench(page, TABLE({ showExpand: true, itemValue: 'id' }))

        const toggle = page.locator('.origam-data-table-row__column--expanded-row button').first()
        await expect(toggle).toBeVisible({ timeout: 5000 })
        await expect(toggle).toHaveAttribute('aria-expanded', 'false', { timeout: 5000 })

        await toggle.click()

        await expect(toggle).toHaveAttribute('aria-expanded', 'true', { timeout: 5000 })
    })

    test('Search variant — search field and table are both rendered', async ({ page }) => {
        await openBench(page, WITH_SEARCH())

        await expect(page.locator('.origam-data-table').first()).toBeVisible({ timeout: 5000 })
        await expect(page.locator('.origam-text-field').first()).toBeVisible({ timeout: 5000 })
    })

    test('Loading variant — table renders in loading state', async ({ page }) => {
        await openBench(page, TABLE({ loading: true }))

        await expect(page.locator('.origam-data-table').first()).toBeVisible({ timeout: 5000 })
    })

    // #371 (point 5) — `mobileBreakpoint` had zero story control. Its
    // default, `'xs'` (threshold 0), is itself the documented fix for a
    // production bug: the row's own `useDisplay(props)` compares the REAL
    // window width to the resolved threshold (`mobile = width < threshold`),
    // so at `'xs'` the comparison is `width < 0`, which is false at every
    // possible viewport width — the table can never be forced into the
    // stacked mobile layout unless the consumer opts in with a higher
    // breakpoint. That is a real-browser layout computation, not a `var()`
    // resolution, so it is verified against Playwright/Chromium rather than
    // asserted in jsdom (cf. CLAUDE.md #398).
    test('mobileBreakpoint variant — default (xs) never forces the stacked mobile layout, even at a narrow viewport', async ({ page }) => {
        // Narrower than every named breakpoint (`sm` = 600 in this DS) —
        // if the default leaked back to the old global 'lg' (1280px), every
        // row here would carry `--mobile`.
        await page.setViewportSize({ width: 375, height: 800 })
        await openBench(page, TABLE())

        const row = page.locator('.origam-data-table-row').first()

        await expect(row).toBeVisible({ timeout: 5000 })
        await expect(row).not.toHaveClass(/origam-data-table-row--mobile/)
    })

    test('Slot — top renders custom header content', async ({ page }) => {
        await openBench(page, TABLE({}, { top: [h('div', { style: 'padding: 12px; font-weight: bold;' }, 'User list')] }))

        await expect(page.getByText('User list')).toBeVisible({ timeout: 5000 })
    })

    test('Playground — table renders with full set of controls', async ({ page }) => {
        await openBench(page, WITH_SEARCH())

        await expect(page.locator('.origam-data-table').first()).toBeVisible({ timeout: 5000 })
    })

    test.describe('Loading shapes', () => {
        // The Histoire variant drove `loading` through HstSelect / HstCheckbox
        // controls; only its default state (enabled, kind='line' → `{ type: 'line' }`)
        // was ever asserted, so the scene carries that value.
        test('loading (all shapes) — default state (kind=line, enabled=true) renders table with progress bar', async ({ page }) => {
            await openBench(page, TABLE({ 'data-cy': 'data-table-loading-interactive', loading: { type: 'line' } }))

            const table = page.locator('[data-cy="data-table-loading-interactive"]')
            await expect(table).toBeVisible({ timeout: 5000 })
            // Headers row is still rendered while loading
            await expect(table.locator('thead').first()).toBeVisible({ timeout: 3000 })
            // A progress bar (linear, role=progressbar) must be present
            await expect(table.locator('[role="progressbar"]').first()).toBeVisible({ timeout: 3000 })
        })
    })

    test.describe('Loading skeleton — zero node added (#1073 lot 2b)', () => {
        const openSkeleton = async (page: Page) => {
            await openBench(page, n('OrigamDataTable', {
                'data-cy': 'data-table-loading-skeleton',
                headers: SKELETON_HEADERS,
                items: [],
                loading: { type: 'skeleton' },
                hideDefaultFooter: true
            }))
            const table = page.locator('[data-cy="data-table-loading-skeleton"]')
            await expect(table.locator('tbody tr').first()).toBeVisible({ timeout: 8000 })
            return table
        }

        test('the placeholder cells are the hosts: no <origam-skeleton> node is mounted', async ({ page }) => {
            const table = await openSkeleton(page)

            await expect(table.locator('tbody tr')).toHaveCount(5)
            await expect(table.locator('tbody td')).toHaveCount(20)
            await expect(table.locator('tbody td.origam--skeleton')).toHaveCount(20)
            await expect(table.locator('.origam-skeleton')).toHaveCount(0)
        })

        test('ONE announcement for the whole table, outside it; every row and cell is aria-hidden', async ({ page }) => {
            const table = await openSkeleton(page)

            await expect(table.getByRole('status')).toHaveCount(1)
            await expect(table.locator('tbody').getByRole('status')).toHaveCount(0)
            await expect(table.locator('table').getByRole('status')).toHaveCount(0)
            await expect(table.locator('tbody tr[aria-hidden="true"]')).toHaveCount(5)
            await expect(table.locator('tbody td[aria-hidden="true"]')).toHaveCount(20)
            await expect(table).toHaveAttribute('aria-busy', 'true')
        })

        test('the bar follows the column: end-aligned column draws a shorter bar flush with the end', async ({ page }) => {
            const table = await openSkeleton(page)
            const cells = table.locator('tbody tr').first().locator('td')

            const geometry = await cells.evaluateAll((tds) => tds.map((td) => {
                const cs = getComputedStyle(td, '::after')
                const rect = td.getBoundingClientRect()
                return { width: parseFloat(cs.width), cell: rect.width, left: parseFloat(cs.left) }
            }))

            // the used `left` of an absolutely positioned pseudo-element is in px:
            // flush with the start edge for text, with the end edge for the figures column
            const flushEnd = (g: { width: number, cell: number, left: number }) => Math.abs(g.cell - (g.left + g.width)) < 24
            expect(flushEnd(geometry[3])).toBe(true)
            expect(flushEnd(geometry[0])).toBe(false)
            expect(geometry[3].width / geometry[3].cell).toBeLessThan(geometry[0].width / geometry[0].cell)
        })

        test('reduced-motion switches the cell pulse off', async ({ page }) => {
            await page.emulateMedia({ reducedMotion: 'reduce' })
            const table = await openSkeleton(page)

            const name = await table.locator('tbody td').first().evaluate((td) => getComputedStyle(td, '::after').animationName)
            expect(name).toBe('none')
        })

        test('pulse runs a finite number of iterations (WCAG 2.2.2)', async ({ page }) => {
            const table = await openSkeleton(page)

            const got = await table.locator('tbody td').first().evaluate((td) => {
                const cs = getComputedStyle(td, '::after')
                return { name: cs.animationName, count: cs.animationIterationCount }
            })
            expect(got.name).toBe('origam-skeleton-pulse')
            expect(Number.isFinite(Number(got.count))).toBe(true)
        })
    })
})
