/**
 * catalog-slot-zones.spec.ts — survol / focus / tap d'une ligne de slot : la zone d'anatomie s'allume (#1684 §4.3)
 *
 * ⛔ Vise le site Nuxt servi, jamais Histoire. Lit la base : sans Postgres semé, `/api/reference/**` répond 503.
 *
 * Contrat :
 *  - le mapping slot → zone est déduit de `anatomy.code` ; un slot mappé porte un bouton `slot-zone-<slot>` ;
 *  - survol de la ligne ou focus clavier du bouton → la pastille de la zone porte `.is-zone-active` dans le schéma,
 *    et seulement celle-là ; la sortie l'éteint ;
 *  - 390 px : un tap sur le bouton fait la même chose ;
 *  - le bouton annonce la relation (nom accessible = slot + zone) et `aria-pressed` suit l'état ;
 *  - tout slot d'une fiche avec anatomie a sa zone (#1731) : aucune ligne sans bouton.
 */

import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

/**
 * La fiche Dialog embarque un OrigamDialog vivant dont le focus-trap reprend le focus dès qu'il est posé ailleurs
 * (mesuré : `button.focus()` → `document.activeElement` = bouton « Close » du playground). Le survol est donc seul
 * vérifié pour elle ; le défaut est à part, côté DS / playground.
 */
const FOCUS_STOLEN = new Set(['dialog'])

const PILOT = ['alert', 'btn', 'chip', 'card', 'dialog', 'list'] as const

async function open (page: Page, slug: string, mode: 'light' | 'dark' = 'light'): Promise<void> {
    const baseURL = test.info().project.use.baseURL!
    await page.context().addCookies([
        { name: 'origam-theme', value: 'origam', url: baseURL },
        { name: 'origam-mode', value: mode, url: baseURL }
    ])
    await page.goto(`/components/${ slug }`, { waitUntil: 'load' })
    await page.waitForFunction(() => {
        const w = window as unknown as { useNuxtApp?: () => { isHydrating: boolean } }
        return w.useNuxtApp !== undefined && !w.useNuxtApp().isHydrating
    }, undefined, { timeout: 30_000 })
    await page.locator('[data-cy^="slot-zone-"]').first().waitFor({ state: 'visible', timeout: 30_000 })
}

const lit = (page: Page) => page.locator('[data-cy="component-slots-schema"] circle.is-zone-active')

for (const mode of ['light', 'dark'] as const) {
    test.describe(`zones de slot — ${ mode }`, () => {
        for (const slug of PILOT) {
            test(`${ slug } : survol et focus allument la zone du slot`, async ({ page }) => {
                await open(page, slug, mode)
                const button = page.locator('[data-cy^="slot-zone-"]').first()
                await expect(button).toBeVisible()
                const slot = (await button.getAttribute('data-cy'))!.replace('slot-zone-', '')

                await expect(lit(page)).toHaveCount(0)

                // survol de la ligne (le dt du slot)
                await page.locator(`[data-slot="${ slot }"]`).hover()
                await expect(lit(page).first()).toBeVisible()
                const hovered = await lit(page).count()
                expect(hovered).toBeGreaterThan(0)

                await page.mouse.move(0, 0)
                await expect(lit(page)).toHaveCount(0)

                if (FOCUS_STOLEN.has(slug)) return

                // focus clavier
                await button.focus()
                await expect(lit(page)).toHaveCount(hovered)
                await expect(button).toHaveAttribute('aria-pressed', 'true')
                await expect(button).toHaveAccessibleName(new RegExp(slot))

                await page.locator('body').click({ position: { x: 1, y: 1 } })
                await expect(lit(page)).toHaveCount(0)
            })
        }

        test('card : le schéma est à gauche de la liste et reste collé en défilant (direction A)', async ({ page }) => {
            await page.setViewportSize({ width: 1280, height: 800 })
            await open(page, 'card', mode)
            const schema = page.locator('[data-cy="component-slots-schema"]')
            const list = page.locator('[data-cy="component-slots-table"]')
            await schema.scrollIntoViewIfNeeded()
            const [s, l] = await Promise.all([schema.boundingBox(), list.boundingBox()])
            expect(s!.x + s!.width).toBeLessThanOrEqual(l!.x + 1)
            expect(await schema.evaluate(el => getComputedStyle(el).position)).toBe('sticky')
        })

        test('card : toucher une pastille du schéma sélectionne la ligne du slot (sens inverse)', async ({ page }) => {
            await open(page, 'card', mode)
            const marker = page.locator('[data-cy="component-slots-schema"] circle').first()
            await marker.scrollIntoViewIfNeeded()
            await marker.dispatchEvent('click')
            await expect(lit(page).first()).toBeVisible()
            await expect(page.locator('.component-slots__name--active')).toHaveCount(1)
            const active = await page.locator('.component-slots__name--active').getAttribute('data-slot')
            await expect(page.locator(`[data-cy="slot-zone-${ active }"]`)).toHaveAttribute('aria-pressed', 'true')
        })

        test('alert : chaque slot a sa zone, #wrapper et #append comprises', async ({ page }) => {
            await open(page, 'alert', mode)
            const rows = await page.locator('[data-cy="component-slots-table"] [data-slot]').count()
            expect(rows).toBeGreaterThan(0)
            await expect(page.locator('[data-cy^="slot-zone-"]')).toHaveCount(rows)
            await expect(page.locator('[data-cy="slot-zone-wrapper"]')).toHaveText('Zone 1')
            await expect(page.locator('[data-cy="slot-zone-append"]')).toBeVisible()
        })
    })
}

test.describe('zones de slot — 390 px', () => {
    test.use({ viewport: { width: 390, height: 844 }, hasTouch: true })

    test('alert : un tap sur le bouton allume la zone', async ({ page }) => {
        await open(page, 'alert')
        // Le slot est épinglé par son nom avant le tap : `.first()` re-résolu après coup peut désigner un autre bouton.
        // `tap()` fait lui-même défiler, vérifie la cible et laisse la mise en page se stabiliser : pas de défilement manuel avant.
        const slot = (await page.locator('[data-cy^="slot-zone-"]').first().getAttribute('data-cy'))!.replace('slot-zone-', '')
        const button = page.locator(`[data-cy="slot-zone-${ slot }"]`)

        // Journal des événements qui pilotent l'état (focus, blur, survol, clic) : joint au rapport si l'assertion échoue.
        await page.evaluate(() => {
            const w = window as unknown as { __zoneLog: string[] }
            w.__zoneLog = []
            for (const name of ['mouseover', 'mouseleave', 'focusin', 'focusout', 'click']) {
                document.addEventListener(name, (e) => {
                    const el = e.target as HTMLElement
                    w.__zoneLog.push(`${ name } ${ el.closest?.('[data-cy]')?.getAttribute('data-cy') ?? el.nodeName }`)
                }, true)
            }
        })

        await button.tap()
        // #1740 : en CI le pointeur sort de la liste juste après le clic (cascade de `mouseleave`) ; la zone choisie reste allumée.
        await page.mouse.move(0, 0)

        try {
            await expect(button).toHaveAttribute('aria-pressed', 'true')
            await expect(lit(page).first()).toBeVisible()
        } catch (error) {
            const log = await page.evaluate(() => (window as unknown as { __zoneLog: string[] }).__zoneLog.join('\n'))
            await test.info().attach('zone-events', { body: log, contentType: 'text/plain' })
            throw error
        }

        // Échap lève la sélection ; un second tap sur le même bouton aussi.
        await page.keyboard.press('Escape')
        await expect(lit(page)).toHaveCount(0)
        await expect(button).toHaveAttribute('aria-pressed', 'false')
        await button.tap()
        await page.mouse.move(0, 0)
        await expect(lit(page).first()).toBeVisible()
        await button.tap()
        await page.mouse.move(0, 0)
        await expect(lit(page)).toHaveCount(0)
    })
})
