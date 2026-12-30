import { expect, test, type Page } from '@playwright/test'
import { openBench, setProps } from './_support/bench'
import { n } from './_support/data-layout-scene'

/**
 * OrigamSection (#1714) — a named `section`, its layout schemas, and the
 * props overriding them.
 */
const ID = 'section'

const section = (props: Record<string, string> = {}, media = true) => n('OrigamSection', { title: 'Pricing', ...props }, {
    default: [n('html:p', {}, 'Body')],
    ...(media ? { media: [n('html:div', {}, 'Media')] } : {})
}, { id: ID })

const root = (page: Page) => page.locator('.origam-section')
const container = (page: Page) => page.locator('.origam-section__container')
const content = (page: Page) => page.locator('.origam-section__content')
const media = (page: Page) => page.locator('.origam-section__media')

test('the title names the section and follows title / titleTag', async ({ page }) => {
    await openBench(page, section())

    await expect(page.getByRole('region', { name: 'Pricing' })).toHaveJSProperty('tagName', 'SECTION')
    await expect(root(page).locator('h2')).toHaveText('Pricing')

    await setProps(page, ID, { title: 'Plans', titleTag: 'h3', tag: 'div' })

    await expect(root(page).locator('h3')).toHaveText('Plans')
    await expect(root(page)).toHaveJSProperty('tagName', 'DIV')
})

test('each layout changes spacing, width or alignment', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await openBench(page, section())

    await expect(root(page)).toHaveCSS('padding-top', '64px')
    await expect(root(page)).toHaveCSS('text-align', 'start')
    await expect(container(page)).toHaveCSS('max-width', '1200px')

    await setProps(page, ID, { layout: 'hero' })
    await expect(root(page)).toHaveCSS('padding-top', '128px')
    await expect(root(page)).toHaveCSS('text-align', 'center')

    await setProps(page, ID, { layout: 'centered' })
    await expect(container(page)).toHaveCSS('max-width', '720px')
    await expect(root(page)).toHaveCSS('text-align', 'center')

    await setProps(page, ID, { layout: 'full-bleed' })
    await expect(container(page)).toHaveCSS('max-width', 'none')
    await expect(root(page)).toHaveCSS('padding-left', '0px')
})

test('split puts the media beside the content, mirrored in RTL, stacked at 375px', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await openBench(page, n('html:div', { id: 'dir' }, [section({ layout: 'split' })]))

    const boxes = async () => [(await content(page).boundingBox())!, (await media(page).boundingBox())!]

    let [c, m] = await boxes()
    expect(m.x).toBeGreaterThan(c.x + c.width - 1)

    await page.evaluate(() => document.getElementById('dir')!.setAttribute('dir', 'rtl'))
    ;[c, m] = await boxes()
    expect(c.x).toBeGreaterThan(m.x + m.width - 1)

    await page.setViewportSize({ width: 375, height: 700 })
    ;[c, m] = await boxes()
    expect(m.y).toBeGreaterThan(c.y + c.height - 1)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
})

test('spacing, dimension and colour props win over the layout', async ({ page }) => {
    await openBench(page, section({ layout: 'hero' }, false))

    await setProps(page, ID, { padding: '6', margin: '4', width: 300, minHeight: 500, bgColor: 'primary', color: 'rgb(255, 0, 128)' })

    await expect(root(page)).toHaveCSS('padding-top', '24px')
    await expect(root(page)).toHaveCSS('margin-top', '16px')
    await expect(root(page)).toHaveCSS('width', '300px')
    await expect(root(page)).toHaveCSS('min-height', '500px')
    await expect(root(page)).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
    await expect(root(page)).toHaveCSS('color', 'rgb(255, 0, 128)')
})

test('a nested section keeps its own layout', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await openBench(page, n('OrigamSection', { layout: 'hero' }, [section({}, false)]))

    await expect(page.locator(`.origam-section .origam-section`)).toHaveCSS('padding-top', '64px')
})
