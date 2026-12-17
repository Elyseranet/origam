/**
 * intro-content — contenu des pages Introduction (#1648)
 *
 * Les chiffres affichés sont calculés (jamais écrits en dur), le mot
 * « honnête » a quitté les titres et eyebrows, « Already in production »
 * a disparu de /roadmap, et /stability porte l'engagement « un patch ne
 * contient jamais de rupture » + le conseil d'épingler la version exacte.
 *
 * Run (serveur marketing sur un port isolé) :
 *   MARKETING_BASE_URL=http://localhost:3187 \
 *   npm exec -w @origam/tests -- playwright test \
 *     --config=playwright.marketing.config.ts intro-content
 */

import { readdirSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, test } from '@playwright/test'
import { waitForHydration } from './_support/hydration'

const here = dirname(fileURLToPath(import.meta.url))
const repo = resolve(here, '..', '..', '..')

const families = readdirSync(resolve(repo, 'packages/ds/src/components'), { withFileTypes: true })
    .filter(e => e.isDirectory()).length
const changelogVersions = (readFileSync(resolve(repo, 'CHANGELOG.md'), 'utf8').match(/^## \[/gm) ?? []).length

const LOCALES = [
    { code: 'en', prefix: '', honest: /honest/i, families: `${families} families`, versions: `${changelogVersions} versions`, production: /already in production/i },
    { code: 'fr', prefix: '/fr', honest: /hon+ête/i, families: `${families} familles`, versions: `${changelogVersions} versions`, production: /déjà en production/i }
]

for (const l of LOCALES) {
    test.describe(`contenu Introduction — ${l.code}`, () => {
        test('/why-origam : chiffre calculé, ni « honnête » dans les titres ni dans l\'eyebrow', async ({ page }) => {
            await page.goto(`${l.prefix}/why-origam`)
            await waitForHydration(page)
            await expect(page.locator('main')).toContainText(l.families)
            const headings = await page.locator('main h1, main h2, main h3, main .home-eyebrow, [data-cy="why-hero-badge"]').allInnerTexts()
            for (const text of headings) expect(text).not.toMatch(l.honest)
        })

        test('/roadmap : plus de « en production », « honnête » absent du titre', async ({ page }) => {
            await page.goto(`${l.prefix}/roadmap`)
            await waitForHydration(page)
            await expect(page.locator('main')).not.toContainText(l.production)
            const headings = await page.locator('main h1, main h2').allInnerTexts()
            for (const text of headings) expect(text).not.toMatch(l.honest)
        })

        test('/stability : nombre de versions calculé depuis le changelog', async ({ page }) => {
            await page.goto(`${l.prefix}/stability`)
            await waitForHydration(page)
            await expect(page.locator('main')).toContainText(l.versions)
            await expect(page.locator('main')).not.toContainText('143')
        })
    })
}

test('/stability (en) : engagement patch, épinglage, mainteneur', async ({ page }) => {
    await page.goto('/stability')
    await waitForHydration(page)
    const main = page.locator('main')
    await expect(main).toContainText('A patch never contains a breaking change')
    await expect(main).toContainText('pin the exact version')
    await expect(main).toContainText('I am the only maintainer')
})

test('/stability (fr) : engagement patch, épinglage, mainteneur', async ({ page }) => {
    await page.goto('/fr/stability')
    await waitForHydration(page)
    const main = page.locator('main')
    await expect(main).toContainText('ne contient jamais de rupture')
    await expect(main).toContainText('épinglez la version exacte')
    await expect(main).toContainText('unique mainteneur')
})
