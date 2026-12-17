import { expect, test, type Page } from '@playwright/test'

import { instance, openBench } from './_support/bench'

/**
 * #1523 census — a theme / `OrigamDefaultsProvider` posing shape props on `origam-btn`
 * (ADR-005 resolver ranks 2-3) reaches every inner button that does not pass them
 * itself. Each scene is measured bare vs themed: radius / height / border of every
 * `.origam-btn` the component renders.
 */
const THEMED = { 'origam-btn': { rounded: 'full', size: 'x-large', variant: 'outlined' } }

const DRILL_SERIES = [{ name: 'R', color: 'primary', data: [{ x: 'Q1', y: 5, drilldown: { id: 'q1', name: 'Q1' } }, { x: 'Q2', y: 7, drilldown: { id: 'q2', name: 'Q2' } }] }]
const DRILL = { datasets: [{ id: 'q1', name: 'Q1', categories: ['a', 'b'], series: [{ name: 'R', data: [1, 2], color: 'primary' }] }, { id: 'q2', name: 'Q2', categories: ['a', 'b'], series: [{ name: 'R', data: [1, 2], color: 'primary' }] }] }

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
    DataTable: instance('OrigamDataTable', { items: [{ a: 1 }], headers: [{ title: 'a', key: 'a' }] }),
    // #1523 rest of the census — scenes that need a fixture, a teleport or extra props
    MediaController: instance('test:MediaControllerDefault'),
    BottomNav: instance('test:BottomNavDefault'),
    FileFieldListItem: instance('test:FileFieldListItem'),
    TextareaFieldRichToolbar: instance('OrigamTextareaField', { modelValue: '', mode: 'rich', label: 'x' }),
    InfiniteScroll: instance('test:InfiniteScrollList', { side: 'end', mode: 'manual', height: '300px' }),
    Dialog: instance('OrigamDialog', { modelValue: true, title: 'x', text: 'x', closable: true }),
    DialogConfirmation: instance('OrigamDialogConfirmation', { modelValue: true, title: 'x', text: 'x', cancellable: true }),
    SnackbarItem: instance('OrigamSnackbarItem', { text: 'x', dismissible: true, actions: [{ label: 'ok' }] }),
    ChartCartesian: instance('OrigamChart', { type: 'column', series: DRILL_SERIES, categories: ['Q1', 'Q2'], height: 320, drilldown: DRILL }),
    ChartPolar: instance('OrigamChart', { type: 'pie', series: DRILL_SERIES, categories: ['Q1', 'Q2'], height: 320, drilldown: DRILL })
}

/** A scene whose buttons only exist after an interaction (a chart breadcrumb appears once drilled). */
const AFTER: Record<string, (page: Page) => Promise<void>> = {
    ChartCartesian: async page => { await page.locator('rect.origam-chart__bar').first().click({ force: true }) },
    ChartPolar: async page => { await page.locator('[data-chart-point]').first().click({ force: true }) }
}

/** Components whose inner buttons own a radius token: a theme `rounded` must not reach them. */
const RADIUS_OWNERS = ['Pagination', 'DataTable', 'NumberField', 'Code', 'CodeGroup', 'BottomNav', 'InfiniteScroll', 'TextareaFieldRichToolbar', 'DialogConfirmation', 'SnackbarItem', 'ChartCartesian', 'ChartPolar']

const measure = (page: Page) => page.locator('.origam-btn').evaluateAll(els => els.map((el, i) => {
    const cs = getComputedStyle(el)
    return { id: `${i}:${el.getAttribute('data-cy') ?? el.getAttribute('aria-label') ?? ''}`, radius: cs.borderTopLeftRadius, height: cs.height, border: cs.borderTopWidth }
}))

const render = async (page: Page, scene: ReturnType<typeof instance>, defaults: object, name = '') => {
    await openBench(page, instance('OrigamDefaultsProvider', { defaults }, { children: { default: [scene] } }))
    await AFTER[name]?.(page)
    await page.waitForTimeout(300)
    return measure(page)
}

for (const [name, scene] of Object.entries(SCENES)) {
    test(`census ${name}`, async ({ page }) => {
        const bare = await render(page, scene, {}, name)
        const themed = await render(page, scene, THEMED, name)
        const diff = bare.flatMap((b, i) => (['radius', 'height', 'border'] as const)
            .filter(k => b[k] !== themed[i]?.[k]).map(k => `${b.id} ${k}: ${b[k]} => ${themed[i]?.[k]}`))
        console.log(`CENSUS ${name} buttons=${bare.length} changed=${diff.length} bare=${JSON.stringify(bare.map(b => [b.radius, b.height]))}\n${diff.join("\n")}`)
        expect(bare.length).toBeGreaterThan(0)
    })
}

for (const name of RADIUS_OWNERS) {
    test(`${name} inner buttons keep their radius under a themed origam-btn rounded`, async ({ page }) => {
        const bare = await render(page, SCENES[name], {}, name)
        const themed = await render(page, SCENES[name], { 'origam-btn': { rounded: 'full' } }, name)
        expect(bare.length).toBeGreaterThan(0)
        expect(themed.map(b => b.radius)).toEqual(bare.map(b => b.radius))
    })
}

/** Owner decision (#1523): inner buttons have a FIXED size, only `variant` follows the theme. */
const SIZE_OWNERS = ['Pagination', 'DataTable', 'NumberField', 'Code', 'CodeGroup', 'Clipboard', 'Carousel', 'Window', 'ColorPicker', 'InfiniteScroll', 'TextareaFieldRichToolbar', 'Dialog', 'DialogConfirmation', 'SnackbarItem', 'ChartCartesian', 'ChartPolar']

for (const name of SIZE_OWNERS) {
    test(`${name} inner buttons keep their height under a themed origam-btn size`, async ({ page }) => {
        const bare = await render(page, SCENES[name], {}, name)
        const themed = await render(page, SCENES[name], { 'origam-btn': { size: 'x-large' } }, name)
        expect(bare.length).toBeGreaterThan(0)
        expect(themed.map(b => b.height)).toEqual(bare.map(b => b.height))
    })
}

/**
 * Measured clean in #1523 (no leak of size nor radius under the themed `origam-btn`): MediaController and
 * FileField already pass their own `size` / token. Kept as guards so they cannot regress.
 */
for (const name of ['MediaController', 'FileFieldListItem']) {
    test(`${name} inner buttons keep radius and height under a themed origam-btn`, async ({ page }) => {
        const bare = await render(page, SCENES[name], {}, name)
        const themed = await render(page, SCENES[name], { 'origam-btn': { rounded: 'full', size: 'x-large' } }, name)
        expect(bare.length).toBeGreaterThan(0)
        expect(themed.map(b => [b.radius, b.height])).toEqual(bare.map(b => [b.radius, b.height]))
    })
}

/** Owner decision (#1523): the frozen radius stays a TOKEN — a brand redeclaring it must still reach the button. */
const BRAND_TOKENS: Record<string, string> = {
    SnackbarItem: '--origam-snackbar-item__action---border-radius',
    ChartCartesian: '--origam-chart__breadcrumb-back---border-radius',
    ChartPolar: '--origam-chart__breadcrumb-back---border-radius'
}

for (const [name, token] of Object.entries(BRAND_TOKENS)) {
    test(`${name} inner button radius follows ${token}`, async ({ page }) => {
        await openBench(page, instance('OrigamDefaultsProvider', { defaults: { 'origam-btn': { rounded: 'full' } } }, { children: { default: [SCENES[name]] } }))
        await AFTER[name]?.(page)
        await page.evaluate(t => document.documentElement.style.setProperty(t, '17px'), token)
        await expect.poll(() => page.locator('.origam-btn').first().evaluate(el => getComputedStyle(el).borderTopLeftRadius)).toBe('17px')
    })
}

/**
 * #1523 — every value of the scale, not only `full` / `x-large`: whatever `rounded` or `size` a theme poses on
 * `origam-btn`, no inner button of any census component changes radius (resp. height). Only `variant` follows.
 */
const ROUNDED_VALUES = ['none', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', 'full', 'x-small', 'small', 'default', 'medium', 'large', 'x-large', 'shaped', 'shaped-invert']
const SIZE_VALUES = ['x-small', 'small', 'default', 'large', 'x-large']

for (const name of Object.keys(SCENES)) {
    test(`census values ${name}: no rounded / size value of a themed origam-btn reaches the inner buttons`, async ({ page }) => {
        const bare = await render(page, SCENES[name], {}, name)
        expect(bare.length).toBeGreaterThan(0)
        const leaks: string[] = []
        for (const rounded of ROUNDED_VALUES) {
            const themed = await render(page, SCENES[name], { 'origam-btn': { rounded } }, name)
            bare.forEach((b, i) => { if (themed[i]?.radius !== b.radius) leaks.push(`rounded=${rounded} ${b.radius} => ${themed[i]?.radius}`) })
        }
        for (const size of SIZE_VALUES) {
            const themed = await render(page, SCENES[name], { 'origam-btn': { size } }, name)
            bare.forEach((b, i) => { if (themed[i]?.height !== b.height) leaks.push(`size=${size} ${b.height} => ${themed[i]?.height}`) })
        }
        expect([...new Set(leaks)]).toEqual([])
    })
}
