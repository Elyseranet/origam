import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import { btn } from './_support/btn-scenes'

/**
 * #367 — an icon-only button sizes itself on `height + density`. In a bottom nav the
 * height is `100%`, so that width would be 100 % of the bar: the nav puts it back to `auto`.
 */
const icon = (id: string) => btn({ icon: 'mdi-home', 'aria-label': id }, { id })
const iconAndText = (id: string) => btn({ prependIcon: 'mdi-home', text: 'Home' }, { id })

const CONTENTS = {
    'icon only': [icon('a'), icon('b'), icon('c')],
    'icon and text': [iconAndText('a'), iconAndText('b'), iconAndText('c')],
    'mixed': [icon('a'), iconAndText('b'), icon('c')]
}

/** The nav's 80px min-width, plus the density of the button. */
const MIN_WIDTH = { compact: 72, default: 80, comfortable: 88 }

for (const [content, buttons] of Object.entries(CONTENTS)) {
    for (const grow of [false, true]) {
        for (const [density, minWidth] of Object.entries(MIN_WIDTH)) {
            test(`${content}, grow ${grow}, ${density}: every button has its nav width`, async ({ page }) => {
                await openBench(page, instance('OrigamBottomNav', { grow, density }, { id: 'nav', children: { default: buttons } }))

                const widths = await page.locator('.origam-bottom-nav .origam-btn').evaluateAll(els => els.map(el => el.getBoundingClientRect().width))

                // 168px is the nav's max-width, reached by `grow` on a desktop bar
                expect(widths).toHaveLength(3)
                widths.forEach((width, i) => {
                    if (grow) expect(width).toBeCloseTo(168, 0)
                    else if (buttons[i].props.icon) expect(width).toBeCloseTo(minWidth, 0)
                    else expect(width).toBeLessThan(168)
                })
            })
        }
    }
}

test('a theme sets the width of the text buttons, icon-only ones keep theirs', async ({ page }) => {
    await openBench(page, instance('OrigamBottomNav', {}, { id: 'nav', children: { default: CONTENTS.mixed } }))
    await page.addStyleTag({ content: 'html[data-theme] { --origam-btn---width: 150px }' })

    await expect.poll(() => page.locator('.origam-bottom-nav .origam-btn').evaluateAll(els => els.map(el => Math.round(el.getBoundingClientRect().width))))
        .toEqual([80, 150, 80])
})
