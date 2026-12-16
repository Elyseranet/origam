import { expect, test } from '@playwright/test'
import { openBench } from './_support/bench'
import { h, n } from './_support/data-layout-scene'

// #1961 — `origam-main` must not write a physical offset inline for a side no layout item reserves.
const withoutItems = n('OrigamLayout', { style: 'height: 240px; position: relative;' }, [
    n('OrigamMain', { class: 'main-1961' }, [h('p', {}, 'content')])
])
const withAppBar = n('OrigamLayout', { style: 'height: 240px; position: relative;' }, [
    n('OrigamAppBar', { name: 'bar-1961', order: '0', height: 48 }, 'bar'),
    n('OrigamMain', { class: 'main-1961' }, [h('p', {}, 'content')])
])

test.describe('OrigamMain — offsets inline (#1961)', () => {
    test('sans item de layout : la règle de classe du consommateur gagne', async ({ page }) => {
        await openBench(page, withoutItems)
        await page.addStyleTag({ content: '.main-1961 { position: absolute; top: 40px; }' })
        const main = page.locator('.main-1961')
        await expect(main).toBeVisible()
        const r = await main.evaluate((el) => ({ inline: el.style.top, top: getComputedStyle(el).top }))
        expect(r.inline).toBe('')
        expect(r.top).toBe('40px')
    })

    test('contrôle : un item réservant le haut pousse toujours le main', async ({ page }) => {
        await openBench(page, withAppBar)
        const main = page.locator('.main-1961')
        await expect(main).toBeVisible()
        await expect.poll(() => main.evaluate((el) => el.style.top)).toBe('48px')
    })
})
