/**
 * catalog-fiche-404.spec.ts — une fiche absente du catalogue répond 404 (#1950)
 *
 * ⛔ Vise le build de production du site Nuxt, base semée. La page garde son état « introuvable »
 * (`<kind>-not-found`, #855) mais le statut HTTP du SSR doit dire 404, comme l'API qu'elle appelle.
 */

import { expect, test, type Page } from '@playwright/test'

import { waitForHydration } from './_support/hydration'

const FAMILIES = [
    { route: 'components', kind: 'component', slug: 'btn' },
    { route: 'composables', kind: 'composable', slug: 'use-color-effect' },
    { route: 'directives', kind: 'directive', slug: null },
    { route: 'enums', kind: 'enum', slug: null },
    { route: 'interfaces', kind: 'interface', slug: null },
    { route: 'types', kind: 'type', slug: 'always' },
    { route: 'utils', kind: 'util', slug: null },
    { route: 'consts', kind: 'const', slug: null }
] as const

/** Le build de production journalise « Hydration completed but contains mismatches ». */
function hydrationErrors (page: Page): string[] {
    const errors: string[] = []
    page.on('console', msg => { if (/hydration/i.test(msg.text())) errors.push(msg.text()) })
    return errors
}

test('/admin/dashboard sans session : redirigé vers la connexion par le serveur, sans écart d’hydratation', async ({ page, request }) => {
    const res = await request.get('/admin/dashboard', { maxRedirects: 0 })
    expect(res.status()).toBe(302)
    expect(res.headers().location).toBe('/admin')

    const errors = hydrationErrors(page)
    await page.goto('/admin/dashboard', { waitUntil: 'load' })
    await waitForHydration(page)
    await expect(page.locator('[data-cy="admin-password"]')).toBeVisible()
    expect(errors).toEqual([])
})

for (const f of FAMILIES) {
    test.describe(`/${ f.route }/<slug>`, () => {
        test('slug absent : HTTP 404 et état « introuvable » visible', async ({ page }) => {
            const errors = hydrationErrors(page)
            const res = await page.goto(`/${ f.route }/zzz-does-not-exist`, { waitUntil: 'load' })
            await waitForHydration(page)
            expect(res?.status()).toBe(404)
            await expect(page.locator(`[data-cy="${ f.kind }-not-found"]`)).toBeVisible()
            expect(errors).toEqual([])
        })

        test('slug existant : HTTP 200 et fiche rendue', async ({ page, request }) => {
            const list = await (await request.get(`/api/reference/${ f.kind }`)).json()
            const slug: string = f.slug ?? (Array.isArray(list) ? list[0]?.slug : list.items?.[0]?.slug)
            expect(slug).toBeTruthy()
            const res = await page.goto(`/${ f.route }/${ slug }`, { waitUntil: 'load' })
            expect(res?.status()).toBe(200)
            await expect(page.locator(`[data-cy="${ f.kind }-not-found"]`)).toHaveCount(0)
        })
    })
}
