/**
 * marketing-seo-head.spec.ts — <head> SEO du site marketing (#1651, #1652, #1581)
 *
 * Contrat, EN et FR, sur l'accueil, /components et une fiche :
 *  - <title> avec un seul suffixe de marque (jamais « · origam design system · origam ») ;
 *  - hreflang en-US, fr-FR et x-default, URL absolues sur l'hôte du canonical (les liens suivent l'environnement) ;
 *  - og:image et twitter:image absolus sur ce même hôte ;
 *  - aucune erreur « [Nuxt Site Config] » dans la console navigateur (l'erreur #1581 est émise côté serveur,
 *    dans le log de démarrage : garde-fou partiel, la mesure complète se lit dans ce log).
 */

import { expect, test } from '@playwright/test'

const PATHS = ['/', '/components', '/components/alert'] as const

for (const prefix of ['', '/fr']) {
    for (const path of PATHS) {
        const url = path === '/' ? prefix || '/' : prefix + path
        test(`head SEO ${ url }`, async ({ page }) => {
            const consoleErrors: string[] = []
            page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()) })

            const res = await page.goto(url, { waitUntil: 'load' })
            expect(res?.status()).toBe(200)

            const title = await page.title()
            expect(title.endsWith(' · origam'), `titre : ${ title }`).toBe(true)
            expect(title.split(' · origam').length - 1, `suffixe en double : ${ title }`).toBe(1)
            expect(title).not.toContain('origam design system')

            const canonical = await page.locator('link[rel="canonical"]').getAttribute('href')
            const origin = new URL(canonical!).origin

            const alternates = await page.locator('link[rel="alternate"][hreflang]').evaluateAll(
                (els) => els.map((e) => [e.getAttribute('hreflang'), e.getAttribute('href')])
            )
            const byLang = Object.fromEntries(alternates) as Record<string, string>
            expect(Object.keys(byLang).sort()).toEqual(['en-US', 'fr-FR', 'x-default'])
            for (const href of Object.values(byLang)) expect(new URL(href).origin).toBe(origin)
            expect(byLang['x-default']).toBe(byLang['en-US'])
            expect(new URL(byLang['fr-FR']).pathname.startsWith('/fr')).toBe(true)

            for (const sel of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
                const content = await page.locator(sel).getAttribute('content')
                expect(new URL(content!).origin).toBe(origin)
                expect(content).toMatch(/\.(png|jpe?g|webp)$/)
            }

            expect(consoleErrors.filter((e) => e.includes('Nuxt Site Config'))).toEqual([])
        })
    }
}
