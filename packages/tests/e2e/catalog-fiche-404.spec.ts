/**
 * catalog-fiche-404.spec.ts — une fiche absente du catalogue répond 404 (#1950)
 *
 * ⛔ Vise le build de production du site Nuxt, base semée. La page garde son état « introuvable »
 * (`<kind>-not-found`, #855) mais le statut HTTP du SSR doit dire 404, comme l'API qu'elle appelle.
 */

import { expect, test } from '@playwright/test'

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

for (const f of FAMILIES) {
    test.describe(`/${ f.route }/<slug>`, () => {
        test('slug absent : HTTP 404 et état « introuvable » visible', async ({ page }) => {
            const res = await page.goto(`/${ f.route }/zzz-does-not-exist`, { waitUntil: 'load' })
            expect(res?.status()).toBe(404)
            await expect(page.locator(`[data-cy="${ f.kind }-not-found"]`)).toBeVisible()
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
