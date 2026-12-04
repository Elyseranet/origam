/**
 * marketing-scroll-hydration.spec.ts — la fin de l'hydratation ne ramene pas la
 * page en haut quand le visiteur a deja defile (#1635).
 *
 * Cible le site Nuxt (`playwright.marketing.config.ts`), jamais Histoire.
 *
 * Cause : Nuxt rejoue le defilement de la navigation initiale a la fin de
 * l'hydratation avec `from === START_LOCATION`, et son routeur par defaut
 * renvoie `{ top: 0 }` sur toute page dont le chemin n'est pas `/`. Corrige par
 * le middleware global `keep-scroll-on-hydration`.
 *
 * Charge lente simulee comme dans le ticket : CPU ralenti par CDP et scripts
 * `/_nuxt/**` retardes. On defile des que le HTML est la, puis on echantillonne
 * apres la fin de l'hydratation (`useNuxtApp().isHydrating === false`).
 */

import { expect, test } from '@playwright/test'

const Y = 525
const PATHS = ['/fr', '/components', '/components/btn', '/theming', '/installation', '/roadmap']

for (const path of PATHS) {
    test(`${path} : defiler avant la fin de l'hydratation garde la position`, async ({ page, context }) => {
        await page.setViewportSize({ width: 390, height: 800 })
        const cdp = await context.newCDPSession(page)
        await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
        await page.route('**/_nuxt/**', async route => {
            await new Promise(resolve => setTimeout(resolve, 2000))
            await route.continue()
        })

        await page.goto(path, { waitUntil: 'domcontentloaded' })
        await page.evaluate(y => window.scrollTo({ top: y, behavior: 'instant' }), Y)
        expect(await page.evaluate(() => Math.round(window.scrollY)), 'page trop courte pour defiler').toBe(Y)

        await page.waitForFunction(() => (window as any).useNuxtApp?.().isHydrating === false, undefined, { timeout: 60_000 })
        // Le defilement differe de Nuxt part juste apres l'hydratation : on echantillonne sur 2 s.
        const samples: number[] = []
        for (let i = 0; i < 8; i++) {
            samples.push(await page.evaluate(() => Math.round(window.scrollY)))
            await page.waitForTimeout(250)
        }
        // Marge de 100 px : l'ancrage de defilement du navigateur decale la position de quelques dizaines de
        // pixels quand la mise en page au-dessus change a l'arrivee du CSS (mesure : +19 et +51). Le defaut,
        // lui, renvoie a 0.
        expect(samples.every(y => Math.abs(y - Y) <= 100), `scrollY apres hydratation (attendu ~${Y}) : ${samples.join(',')}`).toBe(true)
    })
}

test('un changement de page remonte toujours en haut, le retour arriere restaure la position', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 })
    await page.goto('/components', { waitUntil: 'load' })
    await page.waitForFunction(() => (window as any).useNuxtApp?.().isHydrating === false)

    await page.evaluate(y => window.scrollTo({ top: y, behavior: 'instant' }), Y)
    await page.evaluate(() => (window as any).useNuxtApp().$router.push('/theming'))
    await expect.poll(() => page.evaluate(() => Math.round(window.scrollY)), { message: 'nouvelle page : retour en haut' }).toBe(0)

    await page.evaluate(() => history.back())
    await expect.poll(() => page.evaluate(() => location.pathname)).toBe('/components')
    await expect.poll(() => page.evaluate(() => Math.round(window.scrollY)), { message: 'retour arriere : position restauree' }).toBe(Y)
})
