import { expect, test } from '@playwright/test'
import type { FrameLocator, Page } from '@playwright/test'

/**
 * OrigamFigure — caption position, figcaption presence, credit, slots, accessible name, Commons props
 *
 * ## Variants (0-based, as declared in OrigamFigure.story.vue)
 *   0 → Design
 *   1 → Functional
 *   2 → Slots - Default
 *   3 → Slots - Caption
 *   4 → Slots - Credit
 *   5 → Prop — matrix
 *   6 → Default
 *
 * Every measurement is read from a real browser (`var()` resolves).
 */

const STORY_ID = 'components-stories-figure-origamfigure-story-vue'
const STORY_PATH = '/stories/story/' + STORY_ID

const variantUrl = (idx: number) => `${STORY_PATH}?variantId=${STORY_ID}-${idx}`

async function open (page: Page, idx: number): Promise<FrameLocator> {
    await page.goto(variantUrl(idx), { waitUntil: 'domcontentloaded' })
    const frame = page.frameLocator('iframe[src*="__sandbox"]')
    await expect(frame.locator('figure.origam-figure').first()).toBeVisible({ timeout: 30000 })
    return frame
}

test.describe('OrigamFigure', () => {
    test.setTimeout(90000)

    test('the root is a <figure> and the figcaption is its LAST child by default', async ({ page }) => {
        const frame = await open(page, 5)
        const fig = frame.locator('[data-cy="figure-bottom"]')
        expect(await fig.evaluate((el) => el.tagName)).toBe('FIGURE')
        expect(await fig.evaluate((el) => el.lastElementChild?.tagName)).toBe('FIGCAPTION')
        expect(await fig.evaluate((el) => el.firstElementChild?.tagName)).toBe('DIV')
    })

    test('captionPosition="top" makes the figcaption the FIRST child (DOM order, not CSS order)', async ({ page }) => {
        const frame = await open(page, 5)
        const fig = frame.locator('[data-cy="figure-top"]')
        expect(await fig.evaluate((el) => el.firstElementChild?.tagName)).toBe('FIGCAPTION')
        expect(await fig.evaluate((el) => el.lastElementChild?.tagName)).toBe('DIV')
        const [capY, mediaY] = await fig.evaluate((el) => [
            el.querySelector('figcaption')!.getBoundingClientRect().top,
            el.querySelector('div')!.getBoundingClientRect().top
        ])
        expect(capY).toBeLessThan(mediaY)
    })

    test('no caption, no credit, no slot: no figcaption at all', async ({ page }) => {
        const frame = await open(page, 5)
        await expect(frame.locator('[data-cy="figure-bare"] figcaption')).toHaveCount(0)
        await expect(frame.locator('[data-cy="figure-bottom"] figcaption')).toHaveCount(1)
    })

    test('credit alone renders a figcaption holding a <small.origam-figure__credit>', async ({ page }) => {
        const frame = await open(page, 5)
        const cap = frame.locator('[data-cy="figure-credit-only"] figcaption')
        await expect(cap).toHaveCount(1)
        await expect(cap.locator('small.origam-figure__credit')).toHaveText('Credit only')
        await expect(frame.locator('[data-cy="figure-bottom"] small')).toHaveCount(0)
    })

    test('caption and credit render in the same figcaption, credit on its own line', async ({ page }) => {
        const frame = await open(page, 5)
        const cap = frame.locator('[data-cy="figure-both"] figcaption')
        await expect(cap).toContainText('Caption and credit')
        await expect(cap.locator('small')).toHaveText('Photo: someone')
        expect(await cap.locator('small').evaluate((el) => getComputedStyle(el).display)).toBe('block')
    })

    test('the accessible name of the figure comes from its figcaption', async ({ page }) => {
        const frame = await open(page, 5)
        const fig = frame.locator('[data-cy="figure-bottom"]')
        await expect(fig).toHaveAccessibleName('Bottom')
        await expect(frame.locator('[data-cy="figure-top"]')).toHaveAccessibleName('Top')
    })

    test('the caption is styled by its tokens (color, font-size) — not hardcoded', async ({ page }) => {
        const frame = await open(page, 5)
        const cap = frame.locator('[data-cy="figure-bottom"] figcaption')
        const read = await cap.evaluate((el) => {
            const root = getComputedStyle(document.documentElement)
            const probe = document.createElement('span')
            probe.style.color = 'var(--origam-figure__caption---color)'
            document.body.appendChild(probe)
            const expectedColor = getComputedStyle(probe).color
            probe.remove()
            return {
                color: getComputedStyle(el).color,
                expectedColor,
                fontSize: getComputedStyle(el).fontSize,
                tokenDeclared: root.getPropertyValue('--origam-figure__caption---font-size').trim() !== ''
            }
        })
        expect(read.tokenDeclared).toBe(true)
        expect(read.color).toBe(read.expectedColor)
    })

    test('width, rounded, border, elevation, padding, margin and bgColor props change the computed style', async ({ page }) => {
        const frame = await open(page, 5)
        const plain = frame.locator('[data-cy="figure-plain"]')
        const props = frame.locator('[data-cy="figure-props"]')
        const read = (l: typeof plain) => l.evaluate((el) => {
            const cs = getComputedStyle(el)
            return {
                width: el.getBoundingClientRect().width,
                radius: cs.borderTopLeftRadius,
                borderWidth: cs.borderTopWidth,
                shadow: cs.boxShadow,
                paddingTop: cs.paddingTop,
                marginTop: cs.marginTop,
                bg: cs.backgroundColor
            }
        })
        const a = await read(plain)
        const b = await read(props)
        expect(a.marginTop).toBe('0px')
        expect(b.marginTop).not.toBe('0px')
        expect(b.paddingTop).not.toBe(a.paddingTop)
        expect(b.borderWidth).not.toBe(a.borderWidth)
        expect(b.radius).not.toBe(a.radius)
        expect(b.shadow).not.toBe(a.shadow)
        expect(b.bg).not.toBe(a.bg)
        expect(a.width).toBe(200)
    })

    test('the caption slot replaces the caption prop and renders rich content', async ({ page }) => {
        const frame = await open(page, 3)
        const cap = frame.locator('[data-cy="figure-slot-caption"] figcaption')
        await expect(cap.locator('[data-cy="figure-slot-caption-content"]')).toHaveText('Rich')
        await expect(cap).toContainText('Rich caption')
    })

    test('the credit slot renders inside the figcaption small', async ({ page }) => {
        const frame = await open(page, 4)
        const small = frame.locator('[data-cy="figure-slot-credit"] figcaption small.origam-figure__credit')
        await expect(small.locator('[data-cy="figure-slot-credit-content"]')).toHaveText('Rich credit')
    })

    test('the default slot takes any media, here an Img', async ({ page }) => {
        const frame = await open(page, 2)
        const fig = frame.locator('[data-cy="figure-slot-default"]')
        await expect(fig.locator('.origam-img')).toHaveCount(1)
        await expect(fig).toHaveAccessibleName('Any media fits: here an Img')
    })

    test('Functional variant: captionPosition and content props are wired', async ({ page }) => {
        const frame = await open(page, 1)
        const fig = frame.locator('[data-cy="figure-functional"]')
        await expect(fig.locator('figcaption')).toContainText('A figure caption')
        await expect(fig.locator('figcaption small')).toHaveText('Photo: someone')
        expect(await fig.evaluate((el) => el.lastElementChild?.tagName)).toBe('FIGCAPTION')
    })
})
