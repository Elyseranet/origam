import { expect, test, type Page } from '@playwright/test'

import { instance, openBench } from './_support/bench'

/**
 * #1523 census — a theme / `OrigamDefaultsProvider` posing shape props on `origam-btn`
 * (ADR-005 resolver ranks 2-3) reaches every inner button that does not pass them
 * itself. Each scene is measured bare vs themed: radius / height / border of every
 * `.origam-btn` the component renders.
 */
const THEMED = { 'origam-btn': { rounded: 'full', size: 'x-large', variant: 'outlined' } }

const SCENES: Record<string, ReturnType<typeof instance>> = {
    Pagination: instance('OrigamPagination', { length: 6, modelValue: 3, showFirstLastPage: true }),
    NumberField: instance('OrigamNumberField', { modelValue: 3 }),
    Calendar: instance('OrigamCalendar', {}),
    DatePicker: instance('OrigamDatePicker', {}),
    Video: instance('OrigamVideo', { src: 'about:blank' }),
    Audio: instance('OrigamAudio', { src: 'about:blank' }),
    Clipboard: instance('OrigamClipboard', { text: 'x' }),
    Alert: instance('OrigamAlert', { modelValue: true, closable: true, text: 'x' }),
    Chip: instance('OrigamChip', { closable: true, text: 'x' }),
    Carousel: instance('OrigamCarousel', {}),
    Code: instance('OrigamCode', { code: 'x', copyable: true }),
    CodeGroup: instance('OrigamCodeGroup', {}),
    RatingField: instance('OrigamRatingField', {}),
    Window: instance('OrigamWindow', {}),
    ColorPicker: instance('OrigamColorPicker', {}),
    DataTable: instance('OrigamDataTable', { items: [{ a: 1 }], headers: [{ title: 'a', key: 'a' }] })
}

/** Components whose inner buttons own a radius token: a theme `rounded` must not reach them. */
const RADIUS_OWNERS = ['Pagination', 'DataTable', 'NumberField', 'Code', 'CodeGroup']

const measure = (page: Page) => page.locator('.origam-btn').evaluateAll(els => els.map((el, i) => {
    const cs = getComputedStyle(el)
    return { id: `${i}:${el.getAttribute('data-cy') ?? el.getAttribute('aria-label') ?? ''}`, radius: cs.borderTopLeftRadius, height: cs.height, border: cs.borderTopWidth }
}))

const render = async (page: Page, scene: ReturnType<typeof instance>, defaults: object) => {
    await openBench(page, instance('OrigamDefaultsProvider', { defaults }, { children: { default: [scene] } }))
    return measure(page)
}

for (const [name, scene] of Object.entries(SCENES)) {
    test(`census ${name}`, async ({ page }) => {
        const bare = await render(page, scene, {})
        const themed = await render(page, scene, THEMED)
        const diff = bare.flatMap((b, i) => (['radius', 'height', 'border'] as const)
            .filter(k => b[k] !== themed[i]?.[k]).map(k => `${b.id} ${k}: ${b[k]} => ${themed[i]?.[k]}`))
        console.log(`CENSUS ${name} buttons=${bare.length} changed=${diff.length}\n${diff.join('\n')}`)
        expect(bare.length).toBeGreaterThan(0)
    })
}

for (const name of RADIUS_OWNERS) {
    test(`${name} inner buttons keep their radius under a themed origam-btn rounded`, async ({ page }) => {
        const bare = await render(page, SCENES[name], {})
        const themed = await render(page, SCENES[name], { 'origam-btn': { rounded: 'full' } })
        expect(bare.length).toBeGreaterThan(0)
        expect(themed.map(b => b.radius)).toEqual(bare.map(b => b.radius))
    })
}

/** Owner decision (#1523): inner buttons have a FIXED size, only `variant` follows the theme. */
const SIZE_OWNERS = ['Pagination', 'DataTable', 'NumberField', 'Code', 'CodeGroup', 'Clipboard', 'Carousel', 'Window', 'ColorPicker']

for (const name of SIZE_OWNERS) {
    test(`${name} inner buttons keep their height under a themed origam-btn size`, async ({ page }) => {
        const bare = await render(page, SCENES[name], {})
        const themed = await render(page, SCENES[name], { 'origam-btn': { size: 'x-large' } })
        expect(bare.length).toBeGreaterThan(0)
        expect(themed.map(b => b.height)).toEqual(bare.map(b => b.height))
    })
}
