import { expect, test } from '@playwright/test'
import { openBench } from './_support/bench'
import { n } from './_support/data-layout-scene'

/**
 * SPEC — OrigamListItem : Entrée sur un item `href`/`to` SANS prop `link` (#1066)
 *
 * Cause : `handleKeyDown` n'ignorait que `props.link && link.isLink`. Sans `link`, un
 * item `href` (rendu `<a>`) voyait son Entrée interceptée : `preventDefault()` tue
 * l'activation native, puis `navigate(e)` de vue-router refuse un event `defaultPrevented`
 * (guardEvent) -> aucune navigation (WCAG 2.1.1).
 */
// #1727 L5 — Histoire Variant 3 « Functional » with the `Href (tag=a)` control set to `#enter-nav`: a scene.
const SCENE = n('OrigamList', {}, [n('OrigamListItem', { title: 'List item', disabled: false, nav: false, slim: false, link: false, href: '#enter-nav' })])

test('Enter sur un item href sans `link` navigue (activation native non annulée)', async ({ page }) => {
    test.setTimeout(45000)
    await openBench(page, SCENE)

    const sandbox = page
    const row = sandbox.locator('a.origam-list-item').first()
    await expect(row).toBeVisible({ timeout: 12000 })

    await row.evaluate((el) => {
        const w = el.ownerDocument.defaultView as any
        w.__prevented = null
        el.ownerDocument.addEventListener('keydown', (e) => { if (e.key === 'Enter') w.__prevented = e.defaultPrevented })
    })
    await row.focus()
    await page.keyboard.press('Enter')

    const r = await row.evaluate((el) => ({
        prevented: (el.ownerDocument.defaultView as any).__prevented,
        hash: el.ownerDocument.defaultView!.location.hash,
    }))
    expect(r.prevented).toBe(false)
    expect(r.hash).toBe('#enter-nav')
})
