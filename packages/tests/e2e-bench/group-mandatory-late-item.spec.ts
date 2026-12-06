import { expect, test } from '@playwright/test'
import { openBench } from './_support/bench'
import { n } from './_support/data-layout-scene'

/**
 * #1808 — `useGroup` + `mandatory`: a scene resolves each child component AFTER
 * its parent has mounted, so the items register after the group's `onMounted`.
 * The first non-disabled item must still be selected. Two consumers of the
 * shared composable are covered: OrigamCarousel and OrigamTabs.
 */
test.describe('useGroup mandatory — items registered after the group mounted (#1808)', () => {
    test('OrigamCarousel selects its first slide', async ({ page }) => {
        await openBench(page, n('OrigamCarousel', { mandatory: true, height: 120 }, [
            n('OrigamCarouselItem', {}, 'Slide A'),
            n('OrigamCarouselItem', {}, 'Slide B')
        ]))
        await expect(page.locator('.origam-carousel__controls-item')).toHaveCount(2)
        await expect(page.locator('.origam-carousel__controls-item').first()).toHaveClass(/origam-btn--active/)
        await expect(page.locator('.origam-carousel__controls-item.origam-btn--active')).toHaveCount(1)
    })

    test('OrigamTabs selects its first tab', async ({ page }) => {
        await openBench(page, n('OrigamTabs', { mandatory: true }, [
            n('OrigamTab', { value: 'a' }, 'Tab A'),
            n('OrigamTab', { value: 'b' }, 'Tab B')
        ]))
        const tabs = page.locator('[role="tab"]')
        await expect(tabs).toHaveCount(2)
        await expect(tabs.first()).toHaveAttribute('aria-selected', 'true')
        await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'false')
    })
})
