/**
 * stability — mise en page de /stability (#1648, direction A validée le 2026-12-02)
 *
 *  - anatomie du numéro : la version courante, lue dans CHANGELOG.md (jamais écrite en dur), en très grand,
 *    chaque partie (majeur, mineur, patch) avec sa légende ;
 *  - encart d'épinglage : la ligne de package.json à copier porte cette même version ;
 *  - frise : les 4 dernières mineures du changelog, la rupture signalée quand une de leurs notes l'annonce ;
 *  - trois bandes : papier, lavande, papier ; le bouton Installer ouvre l'en-tête.
 *
 * Run (serveur marketing sur un port isolé) :
 *   MARKETING_BASE_URL=http://localhost:3648 \
 *   npm exec -w @origam/tests -- playwright test --config=playwright.marketing.config.ts stability
 */

import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, test } from '@playwright/test'
import { waitForHydration } from './_support/hydration'

const here = dirname(fileURLToPath(import.meta.url))
const repo = resolve(here, '..', '..', '..')
const changelog = readFileSync(resolve(repo, 'CHANGELOG.md'), 'utf8')
// Les notes que la page lit : le fichier généré depuis CHANGELOG.md (la dérive est gardée par `changelog:generate:check`).
const generated = readFileSync(resolve(repo, 'packages/marketing/src/consts/changelog-versions.const.ts'), 'utf8')

const releases = changelog.split(/^## \[/m).slice(1)
    .map(block => ({ version: /^(\d+\.\d+\.\d+)\]/.exec(block)?.[1], body: block }))
    .filter((release): release is { version: string, body: string } => release.version !== undefined)

const current = releases[0]!.version
const [major, minor, patch] = current.split('.')
const minors = releases.filter(release => release.version.endsWith('.0')).slice(0, 4)

test.describe('/stability — anatomie du numéro et frise', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/stability')
        await waitForHydration(page)
    })

    test('le numéro courant est celui du changelog, en grand, avec trois légendes', async ({ page }) => {
        const number = page.locator('[data-cy="stability-anatomy-number"]')
        await expect(number).toHaveAttribute('aria-label', `Version ${ current }`)
        await expect(number).toHaveClass(/origam-title/)
        await expect(number).toContainText(`${ major }.${ minor }.${ patch }`)

        const size = await number.evaluate(el => parseFloat(getComputedStyle(el).fontSize))
        expect(size).toBeGreaterThanOrEqual(100)

        for (const [part, value] of [['major', major], ['minor', minor], ['patch', patch]] as const) {
            const caption = page.locator(`[data-cy="stability-anatomy-${ part }"]`)
            await expect(caption).toContainText(`· ${ value }`)
            await expect(caption.locator('h3')).toHaveClass(/origam-title/)
        }
        await expect(page.locator('[data-cy="stability-anatomy-patch"]')).toContainText('A patch never contains a breaking change')
    })

    test('l\'encart d\'épinglage donne la ligne de package.json à copier, à la version courante', async ({ page }) => {
        const pin = page.locator('[data-cy="stability-pin"]')
        await expect(pin).toContainText('pin the exact version')
        await expect(page.locator('[data-cy="stability-pin-code"]')).toContainText(`"origam": "${ current }"`)
        await expect(page.locator('[data-cy="stability-pin-code-copy"]')).toBeVisible()
    })

    test('la frise montre les 4 dernières mineures du changelog, la rupture signalée', async ({ page }) => {
        const items = page.locator('[data-cy="stability-timeline"] > li')
        await expect(items).toHaveCount(4)

        for (const [index, release] of minors.entries()) {
            const line = release.version.split('.').slice(0, 2).join('.')
            const item = items.nth(index)
            await expect(item).toHaveAttribute('data-cy', `stability-timeline-${ line }`)
            await expect(item.locator('.stability-timeline__version')).toHaveText(line)

            const notes = generated.split(`version: '${ release.version }'`)[1]!.split("version: '")[0]!
            const breaking = /breaking: true/.test(notes)
            await expect(item.locator('[data-cy="stability-timeline-breaking"]')).toHaveCount(breaking ? 1 : 0)
        }
    })

    test('trois bandes : papier, lavande, papier, et les six sujets du texte restent sur la page', async ({ page }) => {
        const bands = page.locator('[data-cy="page-stability"] > section')
        await expect(bands).toHaveCount(3)

        const backgrounds = await bands.evaluateAll(sections => sections.map(s => getComputedStyle(s).backgroundColor))
        expect(backgrounds[0]).toBe(backgrounds[2])
        expect(backgrounds[1]).not.toBe(backgrounds[0])

        for (const id of ['number', 'cadence', 'breaking', 'major', 'deprecation', 'limits']) {
            await expect(page.locator(`[data-cy="stability-section-${ id }"]`)).toHaveCount(1)
        }
        await expect(page.locator('main')).toContainText('I am the only maintainer')
    })

    test('le bouton Installer ouvre l\'en-tête, avant « Lire le changelog »', async ({ page }) => {
        const links = page.locator('[data-cy="page-header-actions"] a')
        await expect(links.first()).toHaveAttribute('data-cy', 'page-header-install')
        await expect(links.nth(1)).toHaveAttribute('data-cy', 'stability-hero-changelog')
    })
})
