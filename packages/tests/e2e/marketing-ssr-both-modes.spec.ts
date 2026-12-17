/**
 * #1103 — plus de flash clair -> sombre à la première visite.
 *
 * Sans cookie de mode, le serveur n'épingle aucun mode : il omet `data-mode` et
 * inline les DEUX modes de la marque active, le sombre sous
 * `@media (prefers-color-scheme: dark)`. Un visiteur au système sombre reçoit
 * donc des tokens sombres dès le paint serveur (JavaScript désactivé), et le
 * même rendu après hydratation. Un mode ÉPINGLÉ (cookie) l'emporte sur le @media.
 *
 * Les props de composants (`theme.components`) ne peuvent pas suivre le @media :
 * elles sont amorcées en CLAIR côté serveur ET pour l'hydratation, puis passent
 * au mode système juste après (décision propriétaire, #1103).
 *
 * Run :
 *   MARKETING_BASE_URL=http://localhost:3011 npm exec -w @origam/tests -- \
 *     playwright test --config=playwright.marketing.config.ts marketing-ssr-both-modes
 */

import { expect, test, type Browser } from '@playwright/test'
import { waitForHydration } from './_support/hydration'

type TScheme = 'light' | 'dark'

interface IPaint {
    dataMode: string | null
    bg: string
    surface: string
    classSignature: string
}

/**
 * #1515 — le site rend toujours `origam`, dont les couleurs bougent (#1514). Les
 * références ne sont donc plus des littéraux : ce sont les rendus du MODE ÉPINGLÉ
 * par cookie (`origam-mode`), contre lesquels on compare le rendu non épinglé.
 */
async function reference (browser: Browser, baseURL: string, mode: TScheme): Promise<IPaint> {
    return (await paint(browser, baseURL, { js: false, scheme: mode === 'dark' ? 'light' : 'dark', cookies: { 'origam-mode': mode } })).paint
}

/** Lit le paint courant : tout se fait dans UN evaluate (pas d'état Vue entre deux). */
function readPaint (): IPaint {
    const cs = getComputedStyle(document.body)
    return {
        dataMode: document.documentElement.getAttribute('data-mode'),
        bg: cs.backgroundColor,
        surface: cs.getPropertyValue('--origam-color__surface---default').trim(),
        classSignature: [...document.querySelectorAll('[class*="origam-"]')].map(e => e.className).join('|')
    }
}

async function paint (browser: Browser, baseURL: string, opts: {
    js: boolean
    scheme: TScheme
    cookies?: Record<string, string>
    /** Retarde les images (mesure #1887) : force le cas « image tardive » du CI. */
    imageDelayMs?: number
}): Promise<{ paint: IPaint, hydrationWarnings: string[] }> {
    const ctx = await browser.newContext({ javaScriptEnabled: opts.js, colorScheme: opts.scheme })
    const host = new URL(baseURL).hostname
    await ctx.addCookies(Object.entries(opts.cookies ?? {}).map(([name, value]) => ({ name, value, domain: host, path: '/' })))
    const page = await ctx.newPage()
    const hydrationWarnings: string[] = []
    page.on('console', m => {
        if (/hydrat|mismatch/i.test(m.text())) hydrationWarnings.push(m.text().slice(0, 200))
    })
    if (opts.imageDelayMs) {
        await page.route(/\.(png|jpe?g|webp|avif|gif|svg)(\?|$)/, async route => {
            await new Promise(resolve => setTimeout(resolve, opts.imageDelayMs))
            await route.continue().catch(() => {})
        })
    }
    await page.goto(baseURL + '/', { waitUntil: opts.imageDelayMs ? 'domcontentloaded' : 'load' })
    if (opts.js) {
        await waitForHydration(page)
        // #1887 — `origam-img--booting` est un etat transitoire (retire apres le chargement de l'image),
        // pas un rendu : la signature n'est comparable qu'une fois tous les OrigamImg demarres.
        await page.waitForFunction(() => !document.querySelector('.origam-img--booting'), undefined, { timeout: 15_000 })
    }
    const result = await page.evaluate(readPaint)
    await ctx.close()
    return { paint: result, hydrationWarnings }
}

// NB : Vue émet les avertissements d'hydratation uniquement dans un build de DEV ;
// contre un build de production `hydrationWarnings` vaut [] sans rien prouver.
test.describe('SSR — les deux modes, sans flash (#1103)', () => {
    test('système sombre, sans cookie : sombre dès le paint serveur (JS off) et après hydratation (JS on)', async ({ browser }) => {
        const baseURL = test.info().project.use.baseURL!
        const darkRef = await reference(browser, baseURL, 'dark')
        const lightRef = await reference(browser, baseURL, 'light')
        const off = await paint(browser, baseURL, { js: false, scheme: 'dark' })
        const on = await paint(browser, baseURL, { js: true, scheme: 'dark' })

        expect(darkRef.bg, 'les deux modes épinglés doivent se distinguer, sinon la spec ne prouve rien').not.toBe(lightRef.bg)
        expect(off.paint.dataMode, 'le serveur n\'épingle aucun mode').toBeNull()
        expect(off.paint.bg, 'fond du body au paint serveur').toBe(darkRef.bg)
        expect(off.paint.surface).toBe(darkRef.surface)
        expect(on.paint.bg, 'fond du body après hydratation').toBe(off.paint.bg)
        expect(on.paint.surface).toBe(off.paint.surface)
        expect(on.paint.dataMode, 'le client épingle le mode système').toBe('dark')
        expect(on.hydrationWarnings).toEqual([])
    })

    test('système clair, sans cookie : clair partout', async ({ browser }) => {
        const baseURL = test.info().project.use.baseURL!
        const lightRef = await reference(browser, baseURL, 'light')
        const off = await paint(browser, baseURL, { js: false, scheme: 'light' })
        const on = await paint(browser, baseURL, { js: true, scheme: 'light' })

        expect(off.paint.bg).toBe(lightRef.bg)
        expect(on.paint.bg).toBe(lightRef.bg)
        expect(on.hydrationWarnings).toEqual([])
    })

    test('mode ÉPINGLÉ clair + système sombre : le cookie l\'emporte sur le @media', async ({ browser }) => {
        const baseURL = test.info().project.use.baseURL!
        const off = await paint(browser, baseURL, { js: false, scheme: 'dark', cookies: { 'origam-mode': 'light' } })
        const on = await paint(browser, baseURL, { js: true, scheme: 'dark', cookies: { 'origam-mode': 'light' } })

        const lightRef = await reference(browser, baseURL, 'light')

        expect(off.paint.dataMode).toBe('light')
        expect(off.paint.bg).toBe(lightRef.bg)
        expect(on.paint.bg).toBe(lightRef.bg)
    })

    test('mode ÉPINGLÉ sombre + système clair : le cookie l\'emporte', async ({ browser }) => {
        const baseURL = test.info().project.use.baseURL!
        const off = await paint(browser, baseURL, { js: false, scheme: 'light', cookies: { 'origam-mode': 'dark' } })
        const on = await paint(browser, baseURL, { js: true, scheme: 'light', cookies: { 'origam-mode': 'dark' } })

        const darkRef = await reference(browser, baseURL, 'dark')

        expect(off.paint.dataMode).toBe('dark')
        expect(off.paint.bg).toBe(darkRef.bg)
        expect(on.paint.bg).toBe(darkRef.bg)
    })

    test('système sombre : tokens sombres au serveur, props sombres après hydratation, cookie de marque ancien ignoré', async ({ browser }) => {
        const baseURL = test.info().project.use.baseURL!
        // #1515 — un ancien cookie de marque ne change rien : mêmes rendus que sans lui.
        const cookies = { 'origam-theme': 'editorial' }
        const darkRef = await reference(browser, baseURL, 'dark')
        const serverUnpinned = await paint(browser, baseURL, { js: false, scheme: 'dark', cookies })
        const serverLight = await paint(browser, baseURL, { js: false, scheme: 'light', cookies })
        const hydratedUnpinned = await paint(browser, baseURL, { js: true, scheme: 'dark', cookies })
        const hydratedPinnedDark = await paint(browser, baseURL, { js: true, scheme: 'dark', cookies: { ...cookies, 'origam-mode': 'dark' } })

        // tokens : sombres dès le serveur
        expect(serverUnpinned.paint.bg).toBe(darkRef.bg)
        expect(hydratedUnpinned.paint.bg).toBe(darkRef.bg)
        // props : amorcées en clair côté serveur (même rendu que le serveur en système clair)…
        expect(serverUnpinned.paint.classSignature).toBe(serverLight.paint.classSignature)
        // …puis passées au mode système après hydratation (= rendu d'un mode sombre épinglé)
        expect(hydratedUnpinned.paint.classSignature).toBe(hydratedPinnedDark.paint.classSignature)
        expect(hydratedUnpinned.hydrationWarnings).toEqual([])
    })

    // #1887 — avec une image qui charge tard, la signature ne doit plus porter l'etat transitoire `--booting`.
    test('aucune classe transitoire --booting dans la signature, meme si une image charge tard (#1887)', async ({ browser }) => {
        const baseURL = test.info().project.use.baseURL!
        const slow = await paint(browser, baseURL, { js: true, scheme: 'dark', imageDelayMs: 1500 })
        expect(slow.paint.classSignature).not.toContain('origam-img--booting')
    })
})
