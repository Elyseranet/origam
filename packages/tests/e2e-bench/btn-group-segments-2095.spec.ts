import { expect, test, type Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import { btn } from './_support/btn-scenes'

/** #2095 — the radius and the height of the segments can be set without `!important`. */
const open = (page: Page, props: Record<string, unknown> = {}) => openBench(page, instance('OrigamBtnToggle', props, {
    id: 'toggle',
    children: { default: [btn({ value: 1, text: 'One' }, { id: 'a' }), btn({ value: 2, text: 'Two' }, { id: 'b' })] }
}))

const measure = (page: Page) => page.evaluate(() => {
    const group = document.querySelector('.origam-btn-group') as HTMLElement
    const segment = group.querySelector('.origam-btn') as HTMLElement
    return {
        group: group.getBoundingClientRect().height,
        segment: segment.getBoundingClientRect().height,
        radius: getComputedStyle(segment).borderTopLeftRadius
    }
})

test.describe('#2095 — OrigamBtnGroup segments', () => {
    test('by default: square segments filling the group', async ({ page }) => {
        await open(page)
        expect(await measure(page)).toEqual({ group: 28, segment: 28, radius: '0px' })
    })

    test('variables set on the group, inline', async ({ page }) => {
        await open(page, { style: '--origam-btn-group__btn---border-radius: 11px; --origam-btn-group---height: 52px' })
        expect(await measure(page)).toEqual({ group: 52, segment: 52, radius: '11px' })
    })

    for (const [where, selector] of [['a class on the group', '.origam-btn-group'], ['an ancestor', 'body']]) {
        test(`variables set from ${ where }, without !important`, async ({ page }) => {
            await open(page)
            await page.addStyleTag({ content: `${ selector } { --origam-btn-group__btn---border-radius: 11px; --origam-btn-group---height: 44px }` })
            expect(await measure(page)).toEqual({ group: 44, segment: 44, radius: '11px' })
        })
    }

    test('the `size` prop still drives the height', async ({ page }) => {
        await open(page, { size: 'large' })
        expect(await measure(page)).toMatchObject({ group: 44, segment: 44 })
    })
})
