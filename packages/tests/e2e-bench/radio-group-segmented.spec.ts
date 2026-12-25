import { expect, test, type Locator, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

const ITEMS = [{ value: 'npm', label: 'npm' }, { value: 'pnpm', label: 'pnpm' }, { value: 'yarn', label: 'yarn' }]
const GROUP = (props: Record<string, unknown> = {}) => instance('OrigamRadioGroup', { label: 'Manager', items: ITEMS, modelValue: 'pnpm', segmented: true, ...props })

const segments = (page: Page) => page.locator('.origam-radio-group .origam-selection-control')
const radios = (page: Page) => page.locator('.origam-radio-group input[type="radio"]')

/** Contrast of two opaque CSS colours, resolved by the browser itself. */
const contrast = (page: Page, a: string, b: string) => page.evaluate(([x, y]) => {
    const ctx = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true })!
    const luminance = (colour: string) => {
        ctx.fillStyle = colour
        ctx.fillRect(0, 0, 1, 1)
        const [r, g, bl] = [...ctx.getImageData(0, 0, 1, 1).data].map(v => v / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)

        return 0.2126 * r + 0.7152 * g + 0.0722 * bl
    }
    const [hi, lo] = [luminance(x), luminance(y)].sort((m, n) => n - m)

    return (hi + 0.05) / (lo + 0.05)
}, [a, b])

/** The first painted background at or above the element: what its text or fill is seen against. */
const surface = (target: Locator) => target.evaluate((el) => {
    let node: Element | null = el
    while (node && getComputedStyle(node).backgroundColor === 'rgba(0, 0, 0, 0)') node = node.parentElement

    return node ? getComputedStyle(node).backgroundColor : 'rgb(255, 255, 255)'
})

test.describe('OrigamRadioGroup — segmented (#1127)', () => {
    test('one row of segments, the checked one filled, native radios kept', async ({ page }) => {
        await openBench(page, GROUP())
        await expect(radios(page)).toHaveCount(3)
        const boxes = await Promise.all([0, 1, 2].map(async i => (await segments(page).nth(i).boundingBox())!))

        expect(new Set(boxes.map(b => Math.round(b.y))).size).toBe(1)
        for (const box of boxes) {
            expect(box.height).toBeGreaterThanOrEqual(24)
            expect(box.width).toBeGreaterThanOrEqual(24)
        }
        expect(boxes[1].x).toBeGreaterThan(boxes[0].x)
        await expect(page.locator('.origam-radio-group .origam-selection-control__input > .origam-icon').first()).toBeHidden()
        await expect(segments(page).nth(0)).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
        await expect(segments(page).nth(1)).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
    })

    test('a click anywhere on a segment and the arrow keys move the selection; the ring is visible', async ({ page }) => {
        await openBench(page, GROUP())
        // the native input covers the whole segment: no pixel of it falls outside the hit area
        const [segment, input] = await Promise.all([segments(page).nth(2), radios(page).nth(2)].map(async l => (await l.boundingBox())!))
        expect(input).toEqual(segment)
        await segments(page).nth(2).click({ position: { x: 4, y: 4 } })
        await expect(radios(page).nth(2)).toBeChecked()
        await expect(segments(page).nth(2)).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
        await expect(segments(page).nth(1)).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')

        await radios(page).nth(2).focus()
        await page.keyboard.press('ArrowLeft')
        await expect(radios(page).nth(1)).toBeChecked()
        await expect(radios(page).nth(1)).toBeFocused()
        await expect(segments(page).nth(1)).toHaveCSS('outline-style', 'solid')
        await expect(segments(page).nth(0)).toHaveCSS('outline-style', 'none')
    })

    test('right-to-left lays the segments from the right and the arrows follow', async ({ page }) => {
        await openBench(page, GROUP())
        // what an RTL locale renders: the field wrappers carry `--is-rtl` (the bench ships no RTL locale)
        await page.evaluate(() => {
            for (const el of document.querySelectorAll('.origam-input--is-ltr')) el.classList.replace('origam-input--is-ltr', 'origam-input--is-rtl')
        })
        const first = (await segments(page).nth(0).boundingBox())!
        const last = (await segments(page).nth(2).boundingBox())!

        expect(first.x).toBeGreaterThan(last.x)
        await radios(page).nth(1).focus()
        await page.keyboard.press('ArrowRight')
        await expect(radios(page).nth(0)).toBeChecked()
    })

    test('disabled segments are dimmed and inert; density and colour props do not break the fill', async ({ page }) => {
        await openBench(page, GROUP({ disabled: true }))
        await expect(radios(page).first()).toBeDisabled()
        await expect(segments(page).first()).toHaveCSS('opacity', '0.5')

        await openBench(page, GROUP({ density: 'default' }))
        expect(Math.round((await segments(page).first().boundingBox())!.height)).toBe(36)
        await setProps(page, 'OrigamRadioGroup', { density: 'compact' })
        await expect.poll(async () => Math.round((await segments(page).first().boundingBox())!.height)).toBe(28)
        await setProps(page, 'OrigamRadioGroup', { segmented: false })
        await expect(page.locator('.origam-radio-group .origam-selection-control__input > .origam-icon').first()).toBeVisible()
    })

    for (const mode of ['light', 'dark'] as const) {
        test(`${mode}: text ≥ 4.5 and indicator ≥ 3`, async ({ page }) => {
            await openBench(page, GROUP())
            await page.evaluate((m) => {
                document.documentElement.dataset.theme = m
                document.documentElement.dataset.mode = m
                for (const el of document.querySelectorAll('[data-theme], [data-mode]')) { el.setAttribute('data-theme', m); el.setAttribute('data-mode', m) }
            }, mode)
            // the segments transition their colours
            await page.waitForTimeout(600)
            const track = await surface(page.locator('.origam-radio-group .origam-selection-control-group'))
            const fill = await surface(segments(page).nth(1))
            const on = await segments(page).nth(1).locator('.origam-label').evaluate(el => getComputedStyle(el).color)
            const off = await segments(page).nth(0).locator('.origam-label').evaluate(el => getComputedStyle(el).color)

            expect(await contrast(page, on, fill)).toBeGreaterThanOrEqual(4.5)
            expect(await contrast(page, off, track)).toBeGreaterThanOrEqual(4.5)
            expect(await contrast(page, fill, track)).toBeGreaterThanOrEqual(3)
        })
    }

    test('`bgColor` and `color` do not hide the labels nor the checked fill', async ({ page }) => {
        for (const props of [{ bgColor: 'success' }, { color: 'success' }]) {
            await openBench(page, GROUP(props))
            await page.waitForTimeout(600)

            for (const i of [0, 1]) {
                const text = await segments(page).nth(i).locator('.origam-label').evaluate(el => getComputedStyle(el).color)

                expect(await contrast(page, text, await surface(segments(page).nth(i)))).toBeGreaterThanOrEqual(4.5)
            }
            await expect(page.locator('.origam-radio-group .origam-selection-control__input').first()).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
        }
    })

    test('forced colours keep the checked segment distinct; reduced motion removes the transition', async ({ page }) => {
        await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' })
        await openBench(page, GROUP())
        const [off, on] = await Promise.all([0, 1].map(i => segments(page).nth(i).evaluate(el => getComputedStyle(el).backgroundColor)))

        expect(on).not.toBe(off)
        await expect(segments(page).first()).toHaveCSS('transition-duration', '0s')
    })
})
