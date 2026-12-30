import { expect, test, type Page } from '@playwright/test'
import { openBench, setProps } from './_support/bench'
import { n } from './_support/data-layout-scene'

/**
 * OrigamPage (#1713) — header / main / footer column, and the single-`main`
 * rule against OrigamMain, both ways round.
 */
const PAGE_ID = 'page'

const page_ = (props: Record<string, string> = {}) => n('OrigamPage', props, {
    header: [n('html:div', {}, 'Head')],
    default: [n('html:p', {}, 'Body')],
    footer: [n('html:div', {}, 'Foot')]
}, { id: PAGE_ID })

const root = (page: Page) => page.locator('.origam-page')
const content = (page: Page) => page.locator('.origam-page__content')

test('renders the three landmarks and pins the footer to the bottom', async ({ page }) => {
    await openBench(page, n('html:div', { style: 'height: 400px' }, [page_()]))

    await expect(root(page).locator('> header')).toHaveText('Head')
    await expect(root(page).locator('> main')).toHaveText('Body')
    await expect(root(page).locator('> footer')).toHaveText('Foot')

    const box = (await root(page).boundingBox())!
    const foot = (await root(page).locator('> footer').boundingBox())!
    expect(box.height).toBeCloseTo(400, 0)
    expect(foot.y + foot.height).toBeCloseTo(box.y + box.height, 0)
})

test('tag and contentTag change the rendered elements', async ({ page }) => {
    await openBench(page, page_())
    await expect(root(page).locator('main')).toHaveCount(1)

    await setProps(page, PAGE_ID, { contentTag: 'div' })
    await expect(root(page).locator('main')).toHaveCount(0)

    await setProps(page, PAGE_ID, { contentTag: 'main', tag: 'article' })
    await expect(page.locator('article.origam-page > main')).toHaveCount(1)

    await setProps(page, PAGE_ID, { tag: 'main' })
    await expect(page.locator('main.origam-page')).toHaveCount(1)
    await expect(root(page).locator('main')).toHaveCount(0)
    await expect(content(page)).toHaveJSProperty('tagName', 'DIV')
})

test('padding, margin and dimension props reach the root', async ({ page }) => {
    await openBench(page, page_())
    await expect(root(page)).toHaveCSS('padding-top', '0px')

    await setProps(page, PAGE_ID, { padding: '6', margin: '4', width: 300, minHeight: 500 })

    await expect(root(page)).toHaveCSS('padding-top', '24px')
    await expect(root(page)).toHaveCSS('margin-top', '16px')
    await expect(root(page)).toHaveCSS('width', '300px')
    await expect(root(page)).toHaveCSS('min-height', '500px')
})

test('under OrigamMain there is one main, and holds in RTL at 375px', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 700 })
    await openBench(page, n('html:div', { dir: 'rtl' }, [n('OrigamMain', {}, [page_()])]))

    // the bench host has its own <main>: count inside the OrigamMain only
    await expect(page.locator('.origam-main main')).toHaveCount(0)
    await expect(page.locator('main.origam-main')).toHaveCount(1)
    await expect(content(page)).toHaveJSProperty('tagName', 'DIV')

    await expect(root(page).locator('> header')).toHaveCSS('direction', 'rtl')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
})
