import { expect, test, type Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import { h, n } from './_support/data-layout-scene'

/**
 * #1522 — the `accent` intent really paints, light and dark, on every
 * component that takes an intent. One parameterised table: a missing
 * enumeration paints nothing and throws nothing, only a browser sees it.
 */

const SUN = 'rgb(255, 197, 41)'
const SUN_HOVER = 'rgb(221, 170, 41)'
const INK = 'rgb(27, 17, 39)'
/** `fgSubtle`: the accent AS TEXT / indicator on a neutral surface. */
const TEXT = { light: 'rgb(118, 89, 40)', dark: SUN } as const
const MODES = ['light', 'dark'] as const
const ITEMS = [{ title: 'One', value: 1 }, { title: 'Two', value: 2 }]

type TMode = typeof MODES[number]

interface ICase {
    id: string
    component: string
    props: Record<string, unknown>
    /** A nested scene, when props alone cannot render the surface. */
    root?: Parameters<typeof openBench>[1]
    selector: string
    /** `surface`: sun surface, ink on it. Otherwise the longhand that carries the accent. */
    paints: 'surface' | 'color' | 'background-color' | 'border-top-color' | 'border-left-color' | 'fill'
    /** Expected value when it is not `fgSubtle`. */
    expected?: string
    /** Minimum contrast of `paints` against what is behind it. */
    min?: number
}

const CASES: ICase[] = [
    { id: 'btn-bg', component: 'OrigamBtn', props: { bgColor: 'accent', text: 'Accent' }, selector: '.origam-btn', paints: 'surface' },
    { id: 'btn-color', component: 'OrigamBtn', props: { color: 'accent', text: 'Accent' }, selector: '.origam-btn', paints: 'color', min: 4.5 },
    { id: 'chip-bg', component: 'OrigamChip', props: { bgColor: 'accent', text: 'Accent' }, selector: '.origam-chip', paints: 'surface' },
    { id: 'chip-color', component: 'OrigamChip', props: { color: 'accent', text: 'Accent' }, selector: '.origam-chip', paints: 'color', min: 4.5 },
    { id: 'avatar-tonal', component: 'OrigamAvatar', props: { bgColor: 'accent', tonal: true, text: 'AC' }, selector: '.origam-avatar', paints: 'color', min: 4.5 },
    { id: 'avatar', component: 'OrigamAvatar', props: { bgColor: 'accent', text: 'AC' }, selector: '.origam-avatar', paints: 'surface' },
    { id: 'alert', component: 'OrigamAlert', props: { bgColor: 'accent', text: 'Accent' }, selector: '.origam-alert', paints: 'surface' },
    { id: 'card', component: 'OrigamCard', props: { bgColor: 'accent', title: 'Accent' }, selector: '.origam-card', paints: 'surface' },
    { id: 'sheet', component: 'OrigamSheet', props: { bgColor: 'accent' }, selector: '.origam-sheet', paints: 'surface' },
    { id: 'badge', component: 'OrigamBadge', props: { bgColor: 'accent', content: '3' }, selector: '.origam-badge__badge', paints: 'surface' },
    { id: 'icon', component: 'OrigamIcon', props: { color: 'accent', icon: 'mdi-star' }, selector: '.origam-icon', paints: 'color', min: 3 },
    { id: 'title', component: 'OrigamTitle', props: { color: 'accent', text: 'Accent' }, selector: '.origam-title', paints: 'color', min: 4.5 },
    { id: 'blockquote', component: 'OrigamBlockquote', props: { color: 'accent', text: 'Accent' }, selector: '.origam-blockquote', paints: 'color', min: 4.5 },
    { id: 'blockquote-bar', component: 'OrigamBlockquote', props: { accentColor: 'accent', text: 'Accent' }, selector: '.origam-blockquote', paints: 'border-left-color', min: 3 },
    { id: 'empty-state', component: 'OrigamEmptyState', props: { iconColor: 'accent', icon: 'mdi-star', title: 'Accent' }, selector: '.origam-empty-state__icon', paints: 'color', min: 3 },
    { id: 'snackbar-item', component: 'OrigamSnackbarItem', props: { intent: 'accent', message: 'Accent' }, selector: '.origam-snackbar-item', paints: 'color', min: 4.5 },
    { id: 'progress-linear', component: 'OrigamProgressLinear', props: { color: 'accent', modelValue: 60 }, selector: '.origam-progress__bar', paints: 'background-color', min: 3 },
    { id: 'progress-circular', component: 'OrigamProgressCircular', props: { color: 'accent', modelValue: 60 }, selector: '.origam-progress__overlay', paints: 'color', min: 3 },
    { id: 'switch', component: 'OrigamSwitch', props: { color: 'accent', modelValue: true }, selector: '.origam-switch-track', paints: 'background-color', min: 3 },
    { id: 'checkbox', component: 'OrigamCheckbox', props: { color: 'accent', modelValue: true, label: 'Accent' }, selector: '.origam-selection-control__input', paints: 'color', min: 3 },
    { id: 'radio', component: 'OrigamRadio', props: { color: 'accent', modelValue: true, value: true, label: 'Accent' }, selector: '.origam-selection-control__input', paints: 'color', min: 3 },
    { id: 'text-field', component: 'OrigamTextField', props: { color: 'accent', label: 'Accent', focused: true }, selector: '.origam-label', paints: 'color', min: 4.5 },
    { id: 'label', component: 'OrigamLabel', props: { color: 'accent', text: 'Accent' }, selector: '.origam-label', paints: 'color', min: 4.5 },
    { id: 'divider', component: 'OrigamDivider', props: { color: 'accent' }, selector: '.origam-divider', paints: 'border-top-color', min: 3 },
    { id: 'breadcrumb', component: 'OrigamBreadcrumb', props: { color: 'accent', items: ITEMS }, selector: '.origam-breadcrumb-item', paints: 'color', min: 4.5 },
    { id: 'list', component: 'OrigamList', props: { color: 'accent', items: ITEMS }, selector: '.origam-list-item', paints: 'color', min: 4.5 },
    { id: 'kbd', component: 'OrigamKbd', props: { bgColor: 'accent', text: 'K' }, selector: '.origam-kbd', paints: 'surface' },
    { id: 'toolbar', component: 'OrigamToolbar', props: { bgColor: 'accent', title: 'Accent' }, selector: '.origam-toolbar', paints: 'surface' },
    { id: 'system-bar', component: 'OrigamSystemBar', props: { bgColor: 'accent' }, selector: '.origam-system-bar', paints: 'surface' },
    { id: 'code-header', component: 'OrigamCode', props: { headerBgColor: 'accent', code: 'a', lang: 'ts' }, selector: '.origam-code__header', paints: 'surface' },
    { id: 'table-header', component: 'OrigamTable', props: { headerBgColor: 'accent' }, root: n('OrigamTable', { headerBgColor: 'accent' }, [h('thead', {}, [h('tr', {}, [h('th', {}, 'Accent')])])]), selector: 'th', paints: 'surface' },
    // Indicators painted with the SURFACE rung: the sun itself, under 3:1 on light paper (#1522).
    { id: 'slider-fill', component: 'OrigamSliderField', props: { color: 'accent', modelValue: 40 }, selector: '.origam-slider-field-track__fill', paints: 'background-color', expected: SUN },
    { id: 'timeline-dot', component: 'OrigamTimeline', props: { items: [{ title: 'Accent', intent: 'accent' }] }, selector: '.origam-timeline-item__dot', paints: 'background-color', expected: SUN },
    { id: 'gauge', component: 'OrigamChartGauge', props: { series: [{ name: 'a', data: [50], color: 'accent' }] }, selector: '.origam-chart__gauge-value', paints: 'fill', expected: SUN }
]

const open = async (page: Page, c: ICase, mode: TMode) => {
    await openBench(page, c.root ?? instance(c.component, c.props))
    await page.addStyleTag({ content: '*, *::before, *::after { transition: none !important; animation: none !important; }' })
    // The bench pins `data-theme="light"`; dark is the mode axis alone, as `toggleMode()` leaves it.
    if (mode === 'dark') await page.evaluate(() => {
        document.documentElement.removeAttribute('data-theme')
        document.documentElement.setAttribute('data-mode', 'dark')
    })
    const el = page.locator(c.selector).first()
    await expect(el).toBeAttached()
    return el
}

/** Computed colours of the element, and WCAG ratios composited down to the first opaque layer. */
const read = (el: ReturnType<Page['locator']>, property: string) => el.evaluate((node, prop) => {
    const parse = (s: string) => {
        const n = (s.match(/[-\d.]+/g) ?? []).map(Number)
        const scale = s.startsWith('color(') ? 255 : 1
        return { r: n[0] * scale, g: n[1] * scale, b: n[2] * scale, a: n.length > 3 ? n[3] : 1 }
    }
    type TRgba = ReturnType<typeof parse>
    const over = (f: TRgba, b: TRgba): TRgba => ({ r: f.r * f.a + b.r * (1 - f.a), g: f.g * f.a + b.g * (1 - f.a), b: f.b * f.a + b.b * (1 - f.a), a: 1 })
    const painted = (from: Element | null): TRgba => {
        if (!from) return { r: 255, g: 255, b: 255, a: 1 }
        const own = parse(getComputedStyle(from).backgroundColor)
        if (own.a >= 1) return own
        const below = painted(from.parentElement)
        return own.a > 0 ? over(own, below) : below
    }
    const lum = ({ r, g, b }: TRgba) => {
        const [x, y, z] = [r, g, b].map((v) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : (((v / 255) + 0.055) / 1.055) ** 2.4))
        return 0.2126 * x + 0.7152 * y + 0.0722 * z
    }
    const ratio = (a: TRgba, b: TRgba) => Math.round(((Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05)) * 100) / 100
    const style = getComputedStyle(node)
    const value = style.getPropertyValue(prop)
    // A fill is judged against what lies behind the element, a text against its own surface.
    const behind = prop === 'background-color' ? painted(node.parentElement) : painted(node)
    return {
        value,
        color: style.color,
        background: style.backgroundColor,
        ratio: ratio(over(parse(value), behind), behind),
        textRatio: ratio(over(parse(style.color), painted(node)), painted(node))
    }
}, property)

for (const mode of MODES) {
    test.describe(`#1522 — accent, ${mode}`, () => {
        for (const c of CASES) {
            test(`${c.id} paints accent`, async ({ page }, info) => {
                const el = await open(page, c, mode)
                const got = await read(el, c.paints === 'surface' ? 'background-color' : c.paints)
                info.annotations.push({ type: 'contrast', description: `${mode} ${c.id} ${got.value} text=${got.color} ratio=${c.paints === 'surface' ? got.textRatio : got.ratio}` })
                console.log(info.annotations.at(-1)!.description)
                if (c.paints === 'surface') {
                    expect(got.background).toBe(SUN)
                    expect(got.color).toBe(INK)
                    expect(got.textRatio).toBeCloseTo(11.48, 1)
                    return
                }
                expect(got.value).toBe(c.expected ?? TEXT[mode])
                if (c.min) expect(got.ratio).toBeGreaterThanOrEqual(c.min)
            })
        }

        test('btn hover keeps ink on the darker sun', async ({ page }) => {
            const el = await open(page, CASES[0], mode)
            await el.hover()
            await expect(el).toHaveCSS('background-color', SUN_HOVER)
            const got = await read(el, 'background-color')
            console.log(`${mode} btn-hover ${got.background} text=${got.color} ratio=${got.textRatio}`)
            expect(got.color).toBe(INK)
            expect(got.textRatio).toBeGreaterThanOrEqual(4.5)
        })

        // A disabled Btn drops its intent paint for every intent: `accent` must not differ from `primary`.
        test('btn disabled paints like the other intents', async ({ page }) => {
            const paint = async (bgColor: string) => {
                const el = await open(page, { ...CASES[0], props: { ...CASES[0].props, bgColor, disabled: true } }, mode)
                const got = await read(el, 'background-color')
                return { background: got.background, color: got.color }
            }
            const accent = await paint('accent')
            console.log(`${mode} btn-disabled ${accent.background} text=${accent.color}`)
            expect(accent).toEqual(await paint('primary'))
        })
    })
}
