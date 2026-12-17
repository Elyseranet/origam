/**
 * changelog — spec e2e (DS-first), frise verticale filtrable (#1648, direction A)
 *
 * - La page charge sans erreur JS console ; h1 et h2 sont des OrigamTitle
 * - Le titre annonce le nombre de mineures et de versions, relus dans CHANGELOG.md
 * - Une entrée par mineure (h3), ses correctifs comptés dessous et repliés
 * - Les mineures cassantes sont mises en avant (étiquette + fond pastel), les patchs jamais
 * - Filtres : « ruptures seulement » et recherche, au clavier, état annoncé (role="status")
 * - Plus de sélecteur de version
 * - Audit a11y axe-core : 0 violation critical/serious
 *
 * Run :
 *   npm exec -w @origam/tests -- playwright test \
 *     --config=playwright.marketing.config.ts changelog.spec.ts
 */

import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { waitForHydration } from './_support/hydration'

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
const releases = [...readFileSync(resolve(repo, 'CHANGELOG.md'), 'utf8').matchAll(/^## \[(\d+\.\d+)\.(\d+)\]/gm)]
const MINORS = new Set(releases.map(m => m[1])).size
const VERSIONS = releases.length

const BASE = '/changelog'

test.describe('changelog — DS-first', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(BASE)
        await waitForHydration(page)
    })

    test('la page se charge sans erreur JS console', async ({ page }) => {
        const errors: string[] = []
        page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) })
        await page.goto(BASE)
        await waitForHydration(page)
        expect(errors.filter(e => !e.includes('favicon') && !e.includes('DevTools'))).toHaveLength(0)
    })

    test('le H1 hero et le h2 de section sont des OrigamTitle (.origam-title)', async ({ page }) => {
        await expect(page.locator('#changelog-title')).toHaveClass(/origam-title/)
        await expect(page.locator('#changelog-versions-title')).toHaveClass(/origam-title/)
    })

    test('le titre annonce les mineures et les versions du CHANGELOG.md, jamais un chiffre écrit en dur', async ({ page }) => {
        const title = page.locator('#changelog-versions-title')
        await expect(title).toContainText(`${ MINORS } minor versions`)
        await expect(title).toContainText(`${ VERSIONS } versions`)
    })

    test('une entrée par mineure, chacune titrée en h3, la plus récente en tête', async ({ page }) => {
        const entries = page.locator('[data-cy="changelog-list"] > li')
        await expect(entries).toHaveCount(MINORS)
        await expect(page.locator('[data-cy="changelog-list"] > li > .changelog-minor__head > h3')).toHaveCount(MINORS)
        await expect(page.locator('[data-cy="changelog-list"]')).toHaveJSProperty('tagName', 'OL')

        const first = releases[0][1]
        await expect(entries.first().locator('h3')).toHaveText(first)
    })

    test('plus de sélecteur de version, ni de carte à version unique', async ({ page }) => {
        await expect(page.locator('[data-cy="changelog-version-select"]')).toHaveCount(0)
        await expect(page.locator('[data-cy="changelog-release-card"]')).toHaveCount(0)
    })

    test('les mineures cassantes sont mises en avant : étiquette « Breaking » et fond pastel', async ({ page }) => {
        const breaking = page.locator('[data-cy="changelog-list"] > li[data-breaking="true"]')
        const count = await breaking.count()
        expect(count).toBeGreaterThan(0)
        expect(count).toBeLessThan(MINORS)

        for (let i = 0; i < count; i++) {
            await expect(breaking.nth(i).locator('[data-cy="changelog-breaking-badge"]')).toBeVisible()
        }

        const bg = (selector: string) => page.locator(selector).first().evaluate(el => getComputedStyle(el).backgroundColor)
        const breakingBg = await bg('li[data-breaking="true"] .changelog-minor__card')
        const plainBg = await bg('li[data-breaking="false"] .changelog-minor__card')
        expect(breakingBg).not.toBe(plainBg)
    })

    test('tout en Origam : des OrigamExpansionPanel, jamais de <details> natif', async ({ page }) => {
        await expect(page.locator('[data-cy="page-changelog"] details')).toHaveCount(0)
        await expect(page.locator('[data-cy^="changelog-more-"] .origam-expansion-panel').first()).toBeVisible()
    })

    test('les correctifs sont comptés sous leur mineure et repliés', async ({ page }) => {
        // Le premier panneau peut ne porter que des détails (« Show details », sans chip) : on vise une mineure
        // qui a des correctifs, indépendamment de l'ordre des releases.
        const withPatches = page.locator('[data-cy="changelog-list"] > li').filter({ has: page.locator('[data-cy^="changelog-more-"] .origam-expansion-panel-header .origam-chip') }).first()
        const header = withPatches.locator('.origam-expansion-panel-header').first()
        await expect(header).toHaveAttribute('aria-expanded', 'false')
        await expect(header.locator('.origam-chip').first()).toHaveText(/\d+ patch/)
        await expect(withPatches.locator('.changelog-minor__patch-version')).toHaveCount(0)

        await header.click()
        await expect(header).toHaveAttribute('aria-expanded', 'true')
        await expect(withPatches.locator('.changelog-minor__patch-version').first()).toBeVisible()
        const patchVersions = await withPatches.locator('.changelog-minor__patch-version').allTextContents()
        expect(patchVersions.length).toBeGreaterThan(0)
        for (const version of patchVersions) expect(version).toMatch(/^\d+\.\d+\.[1-9]\d*$/)
    })

    test('ouvrir un panneau ne repeint pas la carte (OrigamCard assombrit son fond à chaque clic reçu)', async ({ page }) => {
        const card = page.locator('[data-cy="changelog-list"] > li[data-breaking="true"]').first().locator('.changelog-minor__card')
        const before = await card.evaluate(el => getComputedStyle(el).backgroundColor)
        await page.locator('[data-cy^="changelog-more-"] .origam-expansion-panel-header').first().click()
        await page.mouse.move(2, 2)
        await expect(card).toHaveCSS('background-color', before)
    })

    test('le panneau s\'ouvre et se ferme au clavier (Entrée)', async ({ page }) => {
        const header = page.locator('[data-cy^="changelog-more-"] .origam-expansion-panel-header').first()
        await header.focus()
        await page.keyboard.press('Enter')
        await expect(header).toHaveAttribute('aria-expanded', 'true')
        await page.keyboard.press('Enter')
        await expect(header).toHaveAttribute('aria-expanded', 'false')
    })

    test('le cerisier de la maquette orne la première mineure cassante, et elle seule', async ({ page }) => {
        const sakura = page.locator('[data-cy="changelog-sakura"]')
        await expect(sakura).toHaveCount(1)
        await expect(sakura).toHaveClass(/enso-art/)
        await expect(page.locator('[data-cy="changelog-list"] > li[data-breaking="true"]').first().locator('[data-cy="changelog-sakura"]')).toHaveCount(1)
        const painted = await sakura.evaluate(el => ({ image: getComputedStyle(el).backgroundImage, width: el.getBoundingClientRect().width }))
        expect(painted.image).toContain('sakura-corner')
        expect(Math.round(painted.width)).toBe(120)
    })

    test('un patch ne porte jamais l\'étiquette « Breaking »', async ({ page }) => {
        await expect(page.locator('.changelog-minor__item--patch [data-cy="changelog-breaking-badge"]')).toHaveCount(0)
    })

    test('le filtre « ruptures » ne garde que les mineures cassantes, annonce le résultat et se lève', async ({ page }) => {
        const status = page.locator('[data-cy="changelog-status"]')
        await expect(status).toHaveAttribute('role', 'status')
        await expect(status).toHaveAttribute('aria-live', 'polite')
        await expect(status).toContainText(String(MINORS))

        const toggle = page.locator('[data-cy="changelog-filter-breaking"]')
        await expect(toggle).toHaveAttribute('aria-pressed', 'false')
        await toggle.click()
        await expect(toggle).toHaveAttribute('aria-pressed', 'true')

        const entries = page.locator('[data-cy="changelog-list"] > li')
        const shown = await entries.count()
        expect(shown).toBeGreaterThan(0)
        expect(shown).toBeLessThan(MINORS)
        await expect(page.locator('[data-cy="changelog-list"] > li[data-breaking="false"]')).toHaveCount(0)
        await expect(status).toContainText(String(shown))

        await page.locator('[data-cy="changelog-filter-all"]').click()
        await expect(entries).toHaveCount(MINORS)
    })

    test('le filtre s\'actionne au clavier (Tab puis Entrée)', async ({ page }) => {
        await page.locator('[data-cy="changelog-filter-all"]').focus()
        await page.keyboard.press('Tab')
        await expect(page.locator('[data-cy="changelog-filter-breaking"]')).toBeFocused()
        await page.keyboard.press('Enter')
        await expect(page.locator('[data-cy="changelog-filter-breaking"]')).toHaveAttribute('aria-pressed', 'true')
        await expect(page.locator('[data-cy="changelog-list"] > li[data-breaking="false"]')).toHaveCount(0)
    })

    test('la recherche trouve une version, et un résultat vide propose de tout réafficher', async ({ page }) => {
        const input = page.locator('[data-cy="changelog-search"] input')
        const entries = page.locator('[data-cy="changelog-list"] > li')

        await input.fill(releases[0][1])
        await expect(entries.first().locator('h3')).toHaveText(releases[0][1])
        // La plus récente est déjà la première entrée AVANT le filtrage : on attend que la liste se réduise.
        await expect.poll(() => entries.count()).toBeLessThan(MINORS)

        await input.fill('zzz-aucune-version-ne-contient-ceci')
        await expect(page.locator('[data-cy="changelog-empty"]')).toBeVisible()
        await expect(page.locator('[data-cy="changelog-status"]')).toContainText('0')

        await page.locator('[data-cy="changelog-reset"]').click()
        await expect(entries).toHaveCount(MINORS)
        await expect(input).toHaveValue('')
    })

    test('l\'eyebrow du hero est celui de l\'en-tete commun (#1587), sans pastille', async ({ page }) => {
        const badge = page.locator('[data-cy="page-header-eyebrow"] [data-cy="changelog-hero-badge"]')
        await expect(badge).toBeVisible()
        await expect(page.locator('[data-cy="page-changelog"] .origam-chip.changelog-hero__badge')).toHaveCount(0)
    })

    test('le lien vers le changelog complet sur GitHub est un OrigamBtn (.origam-btn)', async ({ page }) => {
        const ctaLink = page.locator('[data-cy="changelog-full-link"]')
        await expect(ctaLink).toBeVisible()
        await expect(ctaLink).toHaveClass(/origam-btn/)
    })

    test('aucun <h1> ni <h2> natif brut (hors composant origam-title)', async ({ page }) => {
        await expect(page.locator('article.changelog h1:not(.origam-title, .origam-title *)')).toHaveCount(0)
        await expect(page.locator('article.changelog h2:not(.origam-title, .origam-title *)')).toHaveCount(0)
    })

    test('audit a11y axe-core — 0 violation critical/serious', async ({ page }) => {
        const results = await new AxeBuilder({ page })
            .include('[data-cy="page-changelog"]')
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
            .analyze()
        const critical = results.violations.filter(v => v.impact === 'critical' || v.impact === 'serious')
        if (critical.length > 0) {
            console.error('A11y violations:', JSON.stringify(critical.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.length })), null, 2))
        }
        expect(critical).toHaveLength(0)
    })
})
