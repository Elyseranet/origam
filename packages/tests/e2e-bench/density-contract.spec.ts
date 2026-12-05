import { expect, test, type Page } from '@playwright/test'
import { openBench } from './_support/bench'
import { loadScenes } from './_support/scenes'
import type { IPlaygroundInstance } from '../../playground/src/interfaces/Scene/playground-instance.interface'

/**
 * Migrated from `e2e/density-contract.spec.ts` (Histoire, #1727 L6). The Variant each measure opened is a scene; the measuring code is unchanged.
 */

/**
 * Regression spec — `density="comfortable"` MUST produce a taller box
 * than `density="compact"` on every component that exposes the prop.
 *
 * Pre-fix six components had both rungs hardcoded to the same `+8px`
 * value, making `comfortable` visually identical to `compact` (both
 * shrunk the padding the same amount). The fix sets:
 *   • comfortable → −8px  (gross via `padding − (−8)` formula)
 *   • compact     → +8px  (shrinks via `padding − 8`)
 * For components using `height + density` (BtnGroup) the signs flip:
 *   • comfortable → +8px, compact → −8px.
 *
 * The runtime contract here is component-agnostic: comfortable height
 * MUST be strictly greater than compact height.
 */

const scene = loadScenes('density-contract')

const measureHeightAtDensity = async (
    page: Page,
    roots: IPlaygroundInstance[],
    density: 'compact' | 'default' | 'comfortable',
    selector: string
): Promise<number> => {
    const sandbox = await openBench(page, roots)
    const target = sandbox.locator(selector).first()
    await expect(target).toBeVisible({ timeout: 8000 })

    // Add the density modifier class directly so we don't have to
    // drive the HstSelect dropdown (custom DOM, brittle to e2e).
    await target.evaluate((el, d) => {
        const cls = el.className.replace(/origam-[a-z-]+--density-(compact|default|comfortable)/g, '')
        el.className = `${cls} origam-${el.className.match(/origam-[a-z-]+/)?.[0].replace('origam-', '')}--density-${d}`.trim()
    }, density)

    // Force the modifier with a more reliable approach: read the root class
    // prefix, drop any density modifier, append the requested one.
    await target.evaluate((el, d) => {
        const root = (el.className.match(/origam-[a-z-]+/) || ['origam-alert'])[0]
        el.classList.remove(`${root}--density-compact`, `${root}--density-default`, `${root}--density-comfortable`)
        el.classList.add(`${root}--density-${d}`)
    }, density)

    await page.waitForTimeout(120)
    const box = await target.boundingBox()
    return box?.height ?? 0
}

const ALERT = scene('OrigamAlert::Default')
const BTN_GROUP = scene('OrigamBtnGroup::Design')
const BREADCRUMB = scene('OrigamBreadcrumb::Design')

test('OrigamAlert — comfortable height > compact height', async ({ page }) => {
    const compact = await measureHeightAtDensity(page, ALERT, 'compact', '.origam-alert')
    const comfortable = await measureHeightAtDensity(page, ALERT, 'comfortable', '.origam-alert')
    console.log('[alert] compact=', compact, 'comfortable=', comfortable)
    expect(comfortable).toBeGreaterThan(compact)
})

test('OrigamBtnGroup — comfortable min-height > compact min-height', async ({ page }) => {
    const compact = await measureHeightAtDensity(page, BTN_GROUP, 'compact', '.origam-btn-group')
    const comfortable = await measureHeightAtDensity(page, BTN_GROUP, 'comfortable', '.origam-btn-group')
    console.log('[btn-group] compact=', compact, 'comfortable=', comfortable)
    expect(comfortable).toBeGreaterThan(compact)
})

test('OrigamBreadcrumb — comfortable height > compact height', async ({ page }) => {
    const compact = await measureHeightAtDensity(page, BREADCRUMB, 'compact', '.origam-breadcrumb')
    const comfortable = await measureHeightAtDensity(page, BREADCRUMB, 'comfortable', '.origam-breadcrumb')
    console.log('[breadcrumb] compact=', compact, 'comfortable=', comfortable)
    expect(comfortable).toBeGreaterThan(compact)
})
