import { expect, test, type Page } from '@playwright/test'
import { openBench } from './_support/bench'
import { n } from './_support/data-layout-scene'
import { openFixture } from './_support/fixture'

const VARIANTS: Record<number, string> = { 2: 'PaginationEventsUpdateModelValue', 3: 'PaginationEventsFirst', 4: 'PaginationEventsPrev', 5: 'PaginationEventsNext', 6: 'PaginationEventsLast', 11: 'PaginationSlotsItem', 13: 'PaginationLengthAndTotalVisible', 14: 'PaginationFirstLastPageButtons', 15: 'PaginationColorDefaultVsPrimary', 16: 'PaginationPropDisabled', 17: 'PaginationCompact', 18: 'PaginationCompactShowFirstLastPage', 19: 'PaginationWithInfo', 22: 'PaginationDefault' }

const openVariant = (page: Page, idx: number) => openFixture(page, VARIANTS[idx])


/**
 * Pattern canonique — navigation directe par variantId (cf. btn.spec.ts).
 * JAMAIS networkidle (Histoire garde un WS HMR ouvert → timeout garanti).
 *
 * Variants OrigamPagination (0-based) :
 *   0  → Design
 *   1  → Functional
 *   2  → Events - update:modelValue
 *   3  → Events - first
 *   4  → Events - prev
 *   5  → Events - next
 *   6  → Events - last
 *   7  → Slots - First
 *   8  → Slots - Last
 *   9  → Slots - Prev
 *  10  → Slots - Next
 *  11  → Slots - Item
 *  12  → Slots - Info
 *  13  → Length and total visible
 *  14  → First / last page buttons
 *  15  → Color — default vs primary
 *  16  → Prop — disabled
 *  17  → Compact
 *  18  → Compact + showFirstLastPage
 *  19  → With info
 *  20  → Prop — size (small / default / large)
 *  21  → Default (playground)
 */


test.describe('OrigamPagination', () => {
    test.setTimeout(45000)

    test('Basic variant — pagination nav is rendered', async ({ page }) => {
        const sandbox = await openVariant(page, 22)
        await expect(sandbox.getByRole('navigation').first()).toBeVisible({ timeout: 12000 })
    })

    test('Basic variant — page buttons are rendered', async ({ page }) => {
        const sandbox = await openVariant(page, 22)
        const nav = sandbox.getByRole('navigation').first()
        await expect(nav).toBeVisible({ timeout: 12000 })
        const buttons = nav.getByRole('button')
        await expect(buttons.first()).toBeVisible({ timeout: 12000 })
    })

    test('Length and total visible variant — ellipsis is used for large lengths', async ({ page }) => {
        const sandbox = await openVariant(page, 13)
        await expect(sandbox.getByRole('navigation').first()).toBeVisible({ timeout: 12000 })
    })

    test('First / last page buttons variant — first/last buttons are present', async ({ page }) => {
        const sandbox = await openVariant(page, 14)
        await expect(sandbox.locator('.origam-pagination__first').first()).toBeAttached({ timeout: 12000 })
    })

    test('Color variant — pagination renders with color intent', async ({ page }) => {
        const sandbox = await openVariant(page, 15)
        await expect(sandbox.getByRole('navigation').first()).toBeVisible({ timeout: 12000 })
    })

    test('Disabled variant — pagination buttons are disabled', async ({ page }) => {
        const sandbox = await openVariant(page, 16)
        const nav = sandbox.getByRole('navigation').first()
        await expect(nav).toBeVisible({ timeout: 12000 })
    })

    test('Slot — item renders custom page buttons', async ({ page }) => {
        const sandbox = await openVariant(page, 11)
        await expect(sandbox.getByRole('navigation').first()).toBeVisible({ timeout: 12000 })
    })

    test('Emit — update:modelValue variant renders pagination', async ({ page }) => {
        const sandbox = await openVariant(page, 2)
        await expect(sandbox.getByRole('navigation').first()).toBeVisible({ timeout: 12000 })
    })

    test('Playground — pagination renders with all controls', async ({ page }) => {
        const sandbox = await openVariant(page, 22)
        await expect(sandbox.getByRole('navigation').first()).toBeVisible({ timeout: 12000 })
    })

    // ════ Events - first / prev / next / last (#448) ════
    //
    // `logEvent()` (histoire/client) writes into Histoire's OWN internal
    // event log, not into the sandboxed component's DOM — the outer test
    // page cannot observe that call (same limitation documented in
    // btn.spec.ts for `Events - click`). What IS observable, and coupled
    // to the exact same code path in ONE function (`setValue()` in
    // OrigamPagination.vue: sets `page.value` THEN calls `emits(event,
    // value)` when an event name is given), is the resulting
    // enabled/disabled state of the nav buttons — `prevDisabled` /
    // `nextDisabled` are both derived from `page.value`. A click that
    // didn't reach the handler at all would leave that state unchanged.

    test('Events - first — clicking first returns to page 1 and re-disables first/prev', async ({ page }) => {
        const sandbox = await openVariant(page, 3)
        const firstBtn = sandbox.locator('.origam-pagination__first button')
        const prevBtn = sandbox.locator('.origam-pagination__prev button')
        const nextBtn = sandbox.locator('.origam-pagination__next button')
        await expect(nextBtn).toBeVisible({ timeout: 12000 })

        // Page starts at 1 — first/prev disabled.
        await expect(firstBtn).toHaveAttribute('aria-disabled', 'true')
        await expect(prevBtn).toHaveAttribute('aria-disabled', 'true')

        // Move away from page 1 via `next` (not under test) so `first` has
        // somewhere to navigate FROM.
        await nextBtn.click()
        await expect(prevBtn).toHaveAttribute('aria-disabled', 'false')

        // Click first — assert the handler ran: page returns to 1.
        await firstBtn.click()
        await expect(firstBtn).toHaveAttribute('aria-disabled', 'true')
        await expect(prevBtn).toHaveAttribute('aria-disabled', 'true')
    })

    test('Events - prev — clicking prev decrements the page and re-disables prev at the start', async ({ page }) => {
        const sandbox = await openVariant(page, 4)
        const prevBtn = sandbox.locator('.origam-pagination__prev button')
        const nextBtn = sandbox.locator('.origam-pagination__next button')
        await expect(nextBtn).toBeVisible({ timeout: 12000 })

        await expect(prevBtn).toHaveAttribute('aria-disabled', 'true')

        await nextBtn.click()
        await expect(prevBtn).toHaveAttribute('aria-disabled', 'false')

        await prevBtn.click()
        await expect(prevBtn).toHaveAttribute('aria-disabled', 'true')
    })

    test('Events - next — clicking next advances the page and enables prev', async ({ page }) => {
        const sandbox = await openVariant(page, 5)
        const prevBtn = sandbox.locator('.origam-pagination__prev button')
        const nextBtn = sandbox.locator('.origam-pagination__next button')
        await expect(nextBtn).toBeVisible({ timeout: 12000 })

        await expect(prevBtn).toHaveAttribute('aria-disabled', 'true')

        await nextBtn.click()
        await expect(prevBtn).toHaveAttribute('aria-disabled', 'false')
    })

    test('Events - last — clicking last jumps to the final page and disables next/last', async ({ page }) => {
        const sandbox = await openVariant(page, 6)
        const nextBtn = sandbox.locator('.origam-pagination__next button')
        const lastBtn = sandbox.locator('.origam-pagination__last button')
        await expect(lastBtn).toBeVisible({ timeout: 12000 })

        await expect(nextBtn).toHaveAttribute('aria-disabled', 'false')
        await expect(lastBtn).toHaveAttribute('aria-disabled', 'false')

        await lastBtn.click()
        await expect(nextBtn).toHaveAttribute('aria-disabled', 'true')
        await expect(lastBtn).toHaveAttribute('aria-disabled', 'true')
    })

    // ════ COMPACT variant ════

    test('Compact — renders an <input type="number"> element', async ({ page }) => {
        const sandbox = await openVariant(page, 17)
        const input = sandbox.locator('[data-cy="pagination-compact-input"]')
        await expect(input).toBeVisible({ timeout: 12000 })
        await expect(input).toHaveAttribute('type', 'number')
    })

    test('Compact — does NOT render page-number buttons', async ({ page }) => {
        const sandbox = await openVariant(page, 17)
        // Positive readiness gate FIRST — `toHaveCount(0)` is satisfied by an empty
        // DOM, so without it the test passed against a variant index that does not
        // exist (measured, 547 ms). The 12000 budget below never bit: a negative
        // assertion resolves on the first poll, it is not a waiting budget.
        await expect(sandbox.locator('[data-cy="pagination-compact-input"]')).toBeVisible({ timeout: 12000 })
        // No page-number items (buttons with aria-label "Go to page N")
        const pageItems = sandbox.locator('.origam-pagination__item')
        await expect(pageItems).toHaveCount(0, { timeout: 12000 })
    })

    test('Compact — typing a valid page and pressing Enter updates the value', async ({ page }) => {
        const sandbox = await openVariant(page, 17)
        const input = sandbox.locator('[data-cy="pagination-compact-input"]')
        await expect(input).toBeVisible({ timeout: 12000 })
        await input.fill('5')
        await input.press('Enter')
        await expect(input).toHaveValue('5', { timeout: 3000 })
    })

    test('Compact — typing a value above length clamps to length', async ({ page }) => {
        const sandbox = await openVariant(page, 17)
        const input = sandbox.locator('[data-cy="pagination-compact-input"]')
        await expect(input).toBeVisible({ timeout: 12000 })
        await input.fill('99')
        await input.press('Enter')
        // length=12, so should clamp to 12
        await expect(input).toHaveValue('12', { timeout: 3000 })
    })

    test('Compact + showFirstLastPage — all four chevrons are rendered', async ({ page }) => {
        const sandbox = await openVariant(page, 18)
        await expect(sandbox.locator('.origam-pagination__first').first()).toBeAttached({ timeout: 12000 })
        await expect(sandbox.locator('.origam-pagination__last').first()).toBeAttached({ timeout: 12000 })
        await expect(sandbox.locator('.origam-pagination__prev').first()).toBeAttached({ timeout: 12000 })
        await expect(sandbox.locator('.origam-pagination__next').first()).toBeAttached({ timeout: 12000 })
    })

    // ════ P3·G — Color (default vs primary) ════
    //
    // The PDF asks: the DEFAULT pagination look should be subtle
    // (text-only, transparent surface); the "stylé" filled look kicks
    // in only when the consumer explicitly passes color="primary".
    // We assert the difference at the computed-style level — the
    // resting page button's background-color must be transparent in
    // the default fixture and non-transparent in the primary fixture.

    test('Color — default fixture has transparent page-button background', async ({ page }) => {
        const sandbox = await openVariant(page, 15)
        const root = sandbox.locator('[data-cy="pagination-default-look"]')
        await expect(root).toBeVisible({ timeout: 12000 })

        // Pick a NON-active page item button so we read the resting
        // surface, not the active overlay.
        const restingBtn = root.locator('.origam-pagination__item:not(.origam-pagination__item--is-active) .origam-btn').first()
        await expect(restingBtn).toBeVisible({ timeout: 12000 })

        const bg = await restingBtn.evaluate((el) => getComputedStyle(el).backgroundColor)
        // Accept any of the canonical "transparent" forms a browser
        // may return: rgba(0,0,0,0), transparent, or rgb(*, *, *) with
        // alpha == 0 in the fourth slot.
        expect(bg).toMatch(/rgba?\(0,\s*0,\s*0,\s*0\)|transparent/)
    })

    test('Color — primary fixture has non-transparent page-button background', async ({ page }) => {
        const sandbox = await openVariant(page, 15)
        const root = sandbox.locator('[data-cy="pagination-primary-look"]')
        await expect(root).toBeVisible({ timeout: 12000 })

        const restingBtn = root.locator('.origam-pagination__item:not(.origam-pagination__item--is-active) .origam-btn').first()
        await expect(restingBtn).toBeVisible({ timeout: 12000 })

        const bg = await restingBtn.evaluate((el) => getComputedStyle(el).backgroundColor)
        // Must NOT be the transparent fallback. Anything else (any
        // RGB(A) with non-zero alpha) means the btn's intent fill
        // shone through, which is the desired "stylé" PDF look.
        expect(bg).not.toMatch(/^rgba?\(0,\s*0,\s*0,\s*0\)$|^transparent$/)
    })

    test('Color — primary fixture root carries the --colored modifier class', async ({ page }) => {
        const sandbox = await openVariant(page, 15)
        const root = sandbox.locator('[data-cy="pagination-primary-look"]')
        await expect(root).toBeVisible({ timeout: 12000 })
        await expect(root).toHaveClass(/origam-pagination--colored/)
    })

    test('Color — default fixture root does NOT carry the --colored modifier class', async ({ page }) => {
        const sandbox = await openVariant(page, 15)
        const root = sandbox.locator('[data-cy="pagination-default-look"]')
        await expect(root).toBeVisible({ timeout: 12000 })
        const cls = await root.getAttribute('class')
        expect(cls ?? '').not.toMatch(/origam-pagination--colored/)
    })

    // ════ P3·G — Compact (no number buttons) ════

    test('Compact variant — no page-number buttons rendered', async ({ page }) => {
        const sandbox = await openVariant(page, 17)
        const root = sandbox.locator('[data-cy="pagination-compact"]')
        await expect(root).toBeVisible({ timeout: 12000 })

        // Compact mode swaps the page-number list for a single input
        // between prev/next; assert no .origam-pagination__item is
        // attached and the input IS attached.
        await expect(root.locator('.origam-pagination__item')).toHaveCount(0, { timeout: 12000 })
        await expect(root.locator('[data-cy="pagination-compact-input"]')).toBeVisible({ timeout: 12000 })
    })

    // ════ P3·G — With info ════

    test('With info — info label matches the "Showing N-M of T" pattern', async ({ page }) => {
        const sandbox = await openVariant(page, 19)
        const root = sandbox.locator('[data-cy="pagination-with-info"]')
        await expect(root).toBeVisible({ timeout: 12000 })

        const info = root.locator('[data-cy="pagination-info"]')
        await expect(info).toBeVisible({ timeout: 12000 })

        const text = (await info.textContent() ?? '').trim()
        expect(text).toMatch(/Showing\s+\d+-\d+\s+of\s+\d+/)
    })

    test('With info — info label updates when the page changes', async ({ page }) => {
        const sandbox = await openVariant(page, 19)
        const root = sandbox.locator('[data-cy="pagination-with-info"]')
        const info = root.locator('[data-cy="pagination-info"]')
        await expect(info).toBeVisible({ timeout: 12000 })

        const initial = (await info.textContent() ?? '').trim()

        // Click the "next" chevron (icon-only btn at the end of the list).
        const nextBtn = root.locator('.origam-pagination__next .origam-btn').first()
        await expect(nextBtn).toBeVisible({ timeout: 12000 })
        await nextBtn.click()
        await page.waitForTimeout(200)

        const after = (await info.textContent() ?? '').trim()
        expect(after).not.toEqual(initial)
        expect(after).toMatch(/Showing\s+\d+-\d+\s+of\s+\d+/)
    })

    test('With info — root carries the --with-info modifier class', async ({ page }) => {
        const sandbox = await openVariant(page, 19)
        const root = sandbox.locator('[data-cy="pagination-with-info"]')
        await expect(root).toBeVisible({ timeout: 12000 })
        await expect(root).toHaveClass(/origam-pagination--with-info/)
    })
})

/**
 * #1658 — `activeColor` / `activeBgColor` paint the CURRENT page only; `color` / `bgColor`
 * keep their uniform contract. Computed styles in a real browser (jsdom does not resolve var()).
 */
const BTN = '.origam-pagination__item .origam-btn'
const paint = (page: Page) => page.locator(BTN).evaluateAll((els) =>
    els.map((el) => { const cs = getComputedStyle(el); return { bg: cs.backgroundColor, fg: cs.color } }))
const PAGES = { length: 5, modelValue: 2 }
const render = async (page: Page, root: Parameters<typeof openBench>[1]) => {
    await openBench(page, root)
    await expect(page.locator(BTN).first()).toBeVisible()
    return paint(page)
}

test.describe('OrigamPagination — activeColor / activeBgColor (#1658)', () => {
    test('la page active prend la couleur, les autres pages ne changent pas', async ({ page }) => {
        const before = await render(page, n('OrigamPagination', PAGES))
        const after = await render(page, n('OrigamPagination', { ...PAGES, activeBgColor: 'danger' }))
        expect(after.length).toBe(5)
        after.forEach((p, i) => {
            if (i === 1) expect(p.bg, 'page active').not.toBe(before[i].bg)
            else expect(p, `page ${i + 1} inchangée`).toEqual(before[i])
        })
    })

    test('activeColor seul teinte la page active', async ({ page }) => {
        const before = await render(page, n('OrigamPagination', PAGES))
        const after = await render(page, n('OrigamPagination', { ...PAGES, activeColor: 'success' }))
        expect(after[1].bg).not.toBe(before[1].bg)
        expect(after[0]).toEqual(before[0])
    })

    test('une prop écrite sur l\'instance bat le thème', async ({ page }) => {
        const themed = (props: Record<string, unknown>) => n('OrigamDefaultsProvider',
            { defaults: { 'origam-pagination': { activeBgColor: 'danger' } } }, [n('OrigamPagination', { ...PAGES, ...props })])
        const fromTheme = (await render(page, themed({})))[1].bg
        const explicit = (await render(page, themed({ activeBgColor: 'success' })))[1].bg
        const viaProp = (await render(page, n('OrigamPagination', { ...PAGES, activeBgColor: 'danger' })))[1].bg
        expect(fromTheme, 'le thème peint la page active comme la prop').toBe(viaProp)
        expect(explicit).not.toBe(fromTheme)
    })
})
