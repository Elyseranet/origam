/**
 * HomeProof — section « preuves » sous le hero (#1545).
 *
 * Contrat (piste A, #1594) : le chiffre des familles est tenu dans le vide de
 * l'enso (jamais sur le trait), les cinq autres forment un registre `ol`-like ;
 * six chiffres, chacun avec son libellé et sa définition écrite ;
 * chaque valeur est celle que le script de build mesure dans le dépôt
 * (`generate-build-stats.mjs`), jamais un littéral ; aucun compteur
 * d'adoption (étoiles, téléchargements) ni « WCAG ».
 *
 * Le serveur régénère BUILD_STATS à son démarrage : un fichier de spec ajouté
 * après ce démarrage décale le compte e2e, d'où la régénération (ou le
 * redémarrage) avant de lancer ce spec en local.
 *
 * Run :
 *   npm exec -w @origam/tests -- playwright test \
 *     --config=playwright.marketing.config.ts home-proof
 */

import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

// @ts-expect-error script .mjs sans déclaration de types
import { measure } from '../../marketing/scripts/generate-build-stats.mjs'

const STATS = measure()

const EXPECTED: Array<[string, string]> = [
    ['families', String(STATS.componentFamilies)],
    ['charts', String(STATS.chartTypes)],
    ['a11y', String(STATS.a11ySweptStories)],
    ['unit', String(STATS.unitTestFiles)],
    ['e2e', String(STATS.e2eTestFiles)],
    ['license', STATS.license]
]

test.describe('HomeProof — section « preuves »', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/')
        await page.waitForLoadState('load')
    })

    test('la section suit le hero et est labellée par son <h2>', async ({ page }) => {
        const section = page.locator('section.home-proof')
        await expect(section).toHaveAttribute('aria-labelledby', 'proof-title')
        await expect(page.locator('h2#proof-title')).toHaveText('What the repository lets you verify')
        const order = await page.evaluate(() => {
            const hero = document.querySelector('#hero')
            const proof = document.querySelector('section.home-proof')
            return hero && proof ? hero.compareDocumentPosition(proof) & Node.DOCUMENT_POSITION_FOLLOWING : 0
        })
        expect(order).toBeTruthy()
    })

    test('chaque chiffre vaut la mesure du dépôt et porte libellé + définition', async ({ page }) => {
        await expect(page.locator('section.home-proof [role="listitem"]')).toHaveCount(EXPECTED.length - 1)
        await expect(page.locator('section.home-proof [data-cy="proof-value"]')).toHaveCount(EXPECTED.length)
        for (const [key, value] of EXPECTED) {
            const item = page.locator(`[data-cy="proof-${ key }"]`)
            await expect(item.locator('[data-cy="proof-value"]')).toHaveText(value)
            await expect(item.locator('.home-proof__label')).not.toBeEmpty()
            await expect(item.locator('.home-proof__definition')).not.toBeEmpty()
        }
    })

    for (const width of [1440, 390]) {
        test(`registre : le bloc libellé + source est centré sur l'encre du chiffre (${ width } px)`, async ({ page }) => {
            await page.setViewportSize({ width, height: 900 })
            await page.goto('/')
            await page.evaluate(() => document.fonts.ready)
            const gaps = await page.evaluate(() => [...document.querySelectorAll('.home-proof__item')].map(li => {
                const v = li.querySelector('.home-proof__value')!
                const t = li.querySelector('.home-proof__text')!.getBoundingClientRect()
                // boîte d'encre du chiffre : baseline (sonde) ± métriques réelles des glyphes
                const probe = document.createElement('span')
                probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'
                v.insertBefore(probe, v.firstChild)
                const baseline = probe.getBoundingClientRect().bottom
                probe.remove()
                const cs = getComputedStyle(v)
                const ctx = document.createElement('canvas').getContext('2d')!
                ctx.font = `${ cs.fontWeight } ${ cs.fontSize } ${ cs.fontFamily }`
                const m = ctx.measureText(v.textContent!.trim())
                const inkCenter = baseline - (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2
                return Math.abs((t.top + t.bottom) / 2 - inkCenter)
            }))
            expect(gaps).toHaveLength(EXPECTED.length - 1)
            // 1,5 px : métriques de police et antialiasing varient selon l'OS (1,14 px mesuré en CI Linux) ; l'ancien rendu baseline est à 29,6 px minimum
            for (const g of gaps) expect(g).toBeLessThanOrEqual(1.5)
        })
    }

    test('le chiffre des familles reste dans le vide de l\'enso, sans toucher le trait', async ({ page }) => {
        const geometry = await page.evaluate(() => {
            const ring = document.querySelector('.home-proof__ring')!.getBoundingClientRect()
            const value = document.querySelector('.home-proof__seal-value')!.getBoundingClientRect()
            const cx = ring.x + ring.width / 2
            const cy = ring.y + ring.height / 2
            const corners = [[value.left, value.top], [value.right, value.top], [value.left, value.bottom], [value.right, value.bottom]]
            return Math.max(...corners.map(([x, y]) => Math.hypot(x - cx, y - cy))) / (ring.width / 2)
        })
        // le vide de l'enso mesure ~52 % du diametre : le coin le plus eloigne du nombre reste sous 0.52 du rayon
        expect(geometry).toBeLessThan(0.52)
    })

    test('aucun compteur d\'adoption ni promesse WCAG', async ({ page }) => {
        await expect(page.locator('section.home-proof')).not.toContainText(/stars|downloads|WCAG/i)
    })

    test('la version FR traduit libellés et définitions', async ({ page }) => {
        await page.goto('/fr')
        await expect(page.locator('h2#proof-title')).toHaveText('Ce que le dépôt permet de vérifier')
        await expect(page.locator('[data-cy="proof-unit"] .home-proof__definition')).toContainText('pas un nombre de tests')
    })

    test('audit axe-core de la section : 0 violation serious/critical', async ({ page }) => {
        const results = await new AxeBuilder({ page }).include('section.home-proof').analyze()
        const blocking = results.violations.filter(v => v.impact === 'serious' || v.impact === 'critical')
        expect(blocking, JSON.stringify(blocking.map(v => v.id))).toHaveLength(0)
    })
})

// #2089 — un décompte affiché ailleurs que dans les preuves vient de la même mesure
test.describe('décomptes du site', () => {
    const PAGES: Array<[string, number[]]> = [
        ['/', [STATS.componentFamilies, STATS.chartTypes, STATS.a11ySweptStories]],
        ['/installation', [STATS.componentFamilies]]
    ]

    for (const prefix of ['', '/fr']) {
        for (const [path, counts] of PAGES) {
            test(`${ prefix }${ path } : texte et méta portent les nombres mesurés`, async ({ page }) => {
                await page.goto(`${ prefix }${ path }`)
                const meta = await page.locator('meta[name="description"]').getAttribute('content')
                const body = await page.locator('main').innerText()
                expect(meta).toContain(String(STATS.componentFamilies))
                for (const count of counts) expect(body).toContain(String(count))
                expect(`${ meta } ${ body }`).not.toMatch(/\{\w+\}|\b(97|220)\s+(famil|component|composant|stor|sc[eè]ne)/)
            })
        }
    }
})
