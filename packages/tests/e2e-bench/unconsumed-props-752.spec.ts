import { expect, test, type Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import { openFixture } from './_support/fixture'
import { recordOverlayTransitionClasses } from '../e2e/_support/transition-recorder'
import type { ITransitionRecorderWindow } from '../e2e/_support/transition-recorder.interface'

/*********************************************************
 * #752 — props that were declared and reached nothing.
 ********************************************************/
const open = (page: Page, component: string, props: Record<string, unknown>) =>
    openBench(page, instance(component, props as never))

const items = [
    { title: 'Plain', label: 'Mapped', extra: { subtitle: 'From itemProps' } },
    { title: 'Parent', children: [{ title: 'Child' }] }
]

const menu = (page: Page, props: Record<string, unknown> = {}) =>
    open(page, 'OrigamMenu', { modelValue: true, items, closeOnContentClick: false, ...props })

const row = (page: Page, n = 0) => page.locator('.origam-menu__content .origam-list-item').nth(n)

test.describe('#752 OrigamMenu', () => {
    for (const [prop, value, klass] of [['lines', 'two', 'origam-list--two-line'], ['slim', true, 'origam-list--slim'], ['nav', true, 'origam-list--nav']] as const) {
        test(`${prop} reaches the built-in list`, async ({ page }) => {
            await menu(page, { [prop]: value })
            await expect(page.locator('.origam-menu__list')).toHaveClass(new RegExp(klass))
        })
    }

    for (const [prop, value, css, expected] of [
        ['fontSize', '37px', 'font-size', '37px'],
        ['fontWeight', '800', 'font-weight', '800'],
        ['letterSpacing', '7px', 'letter-spacing', '7px'],
        ['lineHeight', '53px', 'line-height', '53px']
    ] as const) {
        test(`${prop} reaches the rows`, async ({ page }) => {
            await menu(page, { [prop]: value })
            await expect(row(page).locator('.origam-list-item__title')).toHaveCSS(css, expected)
        })
    }

    for (const ripple of [true, false]) {
        test(`ripple=${ripple} decides the row ripple`, async ({ page }) => {
            await menu(page, { ripple })
            await row(page).hover()
            await page.mouse.down()
            await expect(row(page).locator('.origam-ripple__container')).toHaveCount(ripple ? 1 : 0)
        })
    }

    test('itemTitle and itemProps map the item objects', async ({ page }) => {
        await menu(page, { itemTitle: 'label', itemProps: 'extra' })
        await expect(row(page).locator('.origam-list-item__title')).toHaveText('Mapped')
        await expect(row(page)).toContainText('From itemProps')
    })

    test('expandIcon replaces the submenu chevron', async ({ page }) => {
        await menu(page, { expandIcon: 'mdi:mdi-star' })
        await expect(row(page, 1).locator('.mdi-star')).toHaveCount(1)
    })
})

test.describe('#752 OrigamContextualMenu', () => {
    const scene = (page: Page, extra: Record<string, unknown>) => openBench(page, [
        instance('html:div', { id: 'zone', style: 'width:100px;height:40px;background:#ccc' }, { id: 'zone' }),
        instance('html:div', { id: 'anchor', style: 'position:fixed;top:400px;left:600px;width:10px;height:10px' }, { id: 'anchor' }),
        instance('OrigamContextualMenu', { items: [{ title: 'Copy' }], ...extra } as never)
    ])

    test('activator binds the context menu to that element', async ({ page }) => {
        await scene(page, { activator: '#zone' })
        await page.locator('#anchor').click({ button: 'right' })
        await page.waitForTimeout(300)
        await expect(page.locator('.origam-menu__content')).toHaveCount(0)
        await page.locator('#zone').click({ button: 'right' })
        await expect(page.locator('.origam-menu__content')).toBeVisible()
    })

    test('target anchors the menu on that element', async ({ page }) => {
        await scene(page, { activator: '#zone', target: '#anchor' })
        await page.locator('#zone').click({ button: 'right' })
        await expect.poll(async () => (await page.locator('.origam-menu__content').boundingBox())?.y ?? 0).toBeGreaterThan(300)
    })
})

const FIELDS = [
    ['OrigamSelect', '.origam-select', { items: ['a'] }],
    ['OrigamColorPickerField', '.origam-color-picker-field', {}],
    ['OrigamDatePickerField', '.origam-date-picker-field', {}]
] as const

test.describe('#752 fields', () => {
    for (const [component, root, props] of FIELDS) {
        for (const [prop, klass] of [['focused', /--focused/], ['dirty', /--dirty/]] as const) {
            test(`${component} ${prop}`, async ({ page }) => {
                await open(page, component, { ...props, [prop]: true })
                // a blur drops the field's own focus state: only the prop can hold it
                const input = page.locator(`${root} input`).first()
                await input.focus()
                await input.blur()
                await expect(page.locator(`${root} .origam-field`).first().or(page.locator(`.origam-field${root}`)).first()).toHaveClass(klass)
            })
        }
    }

    for (const [component, root, props] of FIELDS.slice(0, 2)) {
        test(`${component} transition animates the dropdown`, async ({ page }) => {
            await page.addInitScript(recordOverlayTransitionClasses)
            await open(page, component, { ...props, transition: 'origam-transition--752' })
            await page.locator(`${root} .origam-field__field, ${root} .origam-field`).first().click()
            await expect.poll(() => page.evaluate(() => (window as unknown as ITransitionRecorderWindow).__origamOverlayTransitionClasses?.join(' ') ?? ''))
                .toContain('origam-transition--752-enter')
        })
    }
})

test.describe('#752 input groups', () => {
    for (const component of ['OrigamCheckboxGroup', 'OrigamRadioGroup', 'OrigamRatingField']) {
        test(`${component} focused shows the hint`, async ({ page }) => {
            await open(page, component, { focused: true, hint: 'Focus hint', items: [{ label: 'One', value: 1 }] })
            await expect(page.getByText('Focus hint')).toBeVisible()
        })
    }

    test('OrigamCheckboxGroup indeterminateIcon reaches the checkboxes', async ({ page }) => {
        await open(page, 'OrigamCheckboxGroup', { indeterminateIcon: 'mdi:mdi-star', items: [{ label: 'One', value: 1, indeterminate: true }] })
        await expect(page.locator('.origam-checkbox .mdi-star')).toHaveCount(1)
    })
})

test.describe('#752 other components', () => {
    test('OrigamSliderField centerAffix=false reaches the input', async ({ page }) => {
        await open(page, 'OrigamSliderField', {})
        await expect(page.locator('.origam-input--center-affix')).toHaveCount(1)
        await open(page, 'OrigamSliderField', { centerAffix: false })
        await expect(page.locator('.origam-input')).toHaveCount(1)
        await expect(page.locator('.origam-input--center-affix')).toHaveCount(0)
    })

    for (const prop of ['align', 'alignSm', 'alignMd', 'alignLg', 'alignXl', 'alignXxl']) {
        test(`OrigamDataTableFooter ${prop} reaches the row`, async ({ page }) => {
            await page.setViewportSize({ width: 2600, height: 800 })
            await open(page, 'OrigamDataTable', { [prop]: 'end', headers: [{ key: 'a', title: 'A' }], items: [{ a: 1 }] })
            const infix = prop === 'align' ? '' : `${prop.slice(5).toLowerCase()}-`
            await expect(page.locator('.origam-data-table-footer .origam-row')).toHaveClass(new RegExp(`origam-row--align-${infix}end`))
        })
    }

    for (const [prop, value, css] of [['fontSize', '37px', 'font-size'], ['fontWeight', '800', 'font-weight'], ['letterSpacing', '7px', 'letter-spacing']] as const) {
        test(`OrigamPicker ${prop} reaches the title`, async ({ page }) => {
            await open(page, 'OrigamPicker', { title: 'Title', [prop]: value })
            await expect(page.locator('.origam-picker__title')).toHaveCSS(css, value)
        })
    }

    test('OrigamChipGroup valueComparator selects the matching chip', async ({ page }) => {
        await openFixture(page, 'UnconsumedPropsFunctions')
        await expect(page.locator('.origam-chip--selected')).toHaveText('Chip 2')
    })

    test('OrigamOtpInputField readonly blocks edits', async ({ page }) => {
        await open(page, 'OrigamOtpInputField', { readonly: true, modelValue: '123456' })
        const first = page.locator('.origam-otp-input-field__field').first()
        await expect(first).toHaveAttribute('readonly', '')
        await first.click()
        await first.press('Delete')
        await expect(first).toHaveValue('1')
    })
})

test.describe('#752 loadingText names the loader', () => {
    for (const [component, props] of [
        ['OrigamBtn', { text: 'Save' }],
        ['OrigamField', {}],
        ['OrigamSwitch', {}],
        ['OrigamSwitch', { loading: { type: 'line' } }],
        ['OrigamDataTable', { headers: [{ key: 'a', title: 'A' }], items: [] }]
    ] as const) {
        test(`${component} ${JSON.stringify(props)}`, async ({ page }) => {
            await open(page, component, { loading: true, ...props, loadingText: 'Saving now' })
            await expect(page.getByRole('progressbar', { name: 'Saving now', includeHidden: false })).toHaveCount(1)
            await expect(page.locator(component === 'OrigamDataTable' ? 'thead' : 'body').getByText('Saving now')).toHaveCount(0)
        })
    }

    test('OrigamBtn keeps the spinner decorative without loadingText', async ({ page }) => {
        await open(page, 'OrigamBtn', { text: 'Save', loading: true })
        await expect(page.locator('.origam-btn__progress')).toHaveAttribute('aria-hidden', 'true')
        await expect(page.getByRole('button', { name: 'Save', exact: true })).toHaveCount(1)
    })
})

test.describe('#752 OrigamCarousel color', () => {
    for (const [selector, prop] of [['.origam-carousel__controls-item', 'color'], ['.origam-window__next', 'color']] as const) {
        test(`color paints ${selector}`, async ({ page }) => {
            await open(page, 'test:CarouselSlides', { showArrows: true, color: 'rgb(255, 0, 128)' })
            await expect(page.locator(selector).first()).toHaveCSS(prop, 'rgb(255, 0, 128)')
        })
    }
})

test('#752 OrigamRatingField leaks no removed prop as an attribute', async ({ page }) => {
    await open(page, 'OrigamRatingField', { label: 'Note' })
    await expect(page.locator('.origam-rating-field-item[index], .origam-rating-field-item[label]')).toHaveCount(0)
})
