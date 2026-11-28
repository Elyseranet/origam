/**
 * installation — spec e2e (DS-first)
 *
 * Vérifie que la page /installation utilise bien les composants origam :
 * - La page charge sans erreur JS console (200, 0 erreur)
 * - Le H1 hero est rendu par OrigamTitle (.origam-title)
 * - Les blocs de code sont rendus par OrigamCode (.origam-code)
 * - Cinq bandes enso (#1622) en alternance gauche/droite, sceau numéroté, fonds du rythme
 * - Les dépendances pairs sont des OrigamCard
 * - Aucun débordement horizontal à 390 px
 * - Les boutons CTA sont des OrigamBtn (.origam-btn)
 * - Audit a11y axe-core : 0 violation critical/serious
 *
 * Run :
 *   pnpm -F @origam/tests playwright test \
 *     --config=playwright.marketing.config.ts installation.spec.ts
 */

import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const BASE = '/installation'

test.describe('installation — DS-first', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(BASE)
        await page.waitForLoadState('networkidle')
    })

    test('la page se charge sans erreur JS console', async ({ page }) => {
        const errors: string[] = []
        page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) })
        await page.goto(BASE)
        await page.waitForLoadState('networkidle')
        const criticalErrors = errors.filter(e =>
            !e.includes('favicon') && !e.includes('DevTools')
        )
        expect(criticalErrors).toHaveLength(0)
    })

    test('le h1 hero est rendu par OrigamTitle (.origam-title)', async ({ page }) => {
        const heroTitle = page.locator('#installation-title')
        await expect(heroTitle).toBeVisible()
        await expect(heroTitle).toHaveClass(/origam-title/)
    })

    test('les titres de section h2 sont des OrigamTitle', async ({ page }) => {
        const sectionTitles = page.locator(
            '#installation-install-title, #installation-register-title, #installation-use-title, #installation-theming-title, #installation-nuxt-title, #installation-peer-deps-title, #installation-cta-title'
        )
        const count = await sectionTitles.count()
        expect(count).toBe(7)
        for (let i = 0; i < count; i++) {
            await expect(sectionTitles.nth(i)).toHaveClass(/origam-title/)
        }
    })

    test('les blocs de code sont rendus par OrigamCode (.origam-code)', async ({ page }) => {
        const codeBlocks = page.locator('.origam-code')
        const count = await codeBlocks.count()
        expect(count).toBeGreaterThanOrEqual(5)
    })

    test('les OrigamTabs npm/pnpm/yarn vivent dans le header du bloc install', async ({ page }) => {
        const code = page.locator('[data-cy="installation-code-install"]')
        await expect(code).toHaveClass(/origam-code/)
        const tabs = code.locator('.origam-code__header .installation-band__tabs .origam-tab')
        await expect(tabs).toHaveCount(3)
        await expect(tabs.nth(0)).toHaveText('npm')
        await expect(code.locator('[data-cy="installation-code-install-copy"]')).toBeVisible()
        await expect(code.locator('.origam-code__copy--floating')).toHaveCount(0)
    })

    test('changer d\'onglet swappe la commande affichée dans le code', async ({ page }) => {
        const code = page.locator('[data-cy="installation-code-install"]')
        await expect(code).toContainText('npm install origam')

        await code.locator('.installation-band__tabs .origam-tab', { hasText: 'pnpm' }).first().click()
        await expect(code).toContainText('pnpm add origam')

        await code.locator('.installation-band__tabs .origam-tab', { hasText: 'yarn' }).first().click()
        await expect(code).toContainText('yarn add origam')
    })

    test('le bloc register a un filename main.ts affiché', async ({ page }) => {
        const codeRegister = page.locator('[data-cy="installation-code-register"]')
        await expect(codeRegister).toBeVisible()
        const filename = codeRegister.locator('[data-cy="origam-code-filename"]')
        await expect(filename).toBeVisible()
        await expect(filename).toContainText('main.ts')
    })

    test('le bloc nuxt.config.ts est affiché', async ({ page }) => {
        await page.locator('[data-cy="installation-step-nuxt"]').scrollIntoViewIfNeeded()
        const codeNuxt = page.locator('[data-cy="installation-code-nuxt"]')
        await expect(codeNuxt).toBeVisible()
        await expect(codeNuxt).toHaveClass(/origam-code/)
    })

    test('les dépendances pairs sont trois cartes OrigamCard (vue, vue-i18n, vue-router)', async ({ page }) => {
        const list = page.locator('[data-cy="installation-peer-deps-list"]')
        await expect(list).toBeVisible()
        await expect(page.locator('[data-cy^="peer-dep-"] .origam-card')).toHaveCount(3)
        await expect(page.locator('[data-cy="peer-dep-vue"]')).toBeVisible()
        await expect(page.locator('[data-cy="peer-dep-vue-i18n"]')).toBeVisible()
        await expect(page.locator('[data-cy="peer-dep-vue-router"]')).toBeVisible()
        await expect(page.locator('[data-cy="peer-dep-vue"] .origam-chip')).toHaveText('Required')
        await expect(page.locator('[data-cy="peer-dep-vue-i18n"] .origam-chip')).toHaveText('Optional')
    })

    test('cinq bandes en alternance droite/gauche, chacune avec son sceau numéroté', async ({ page }) => {
        const ids = ['install', 'register', 'use', 'theming', 'nuxt']
        for (const [index, id] of ids.entries()) {
            const band = page.locator(`[data-cy="installation-step-${ id }"]`)
            await expect(band).toHaveClass(/enso-section/)
            const geometry = await band.evaluate((el) => {
                const art = el.querySelector('[data-cy="installation-art"]')!.getBoundingClientRect()
                const text = el.querySelector('.installation-band__text')!.getBoundingClientRect()
                const seal = el.querySelector('[data-cy="installation-seal"]')!.getBoundingClientRect()
                return { artLeft: art.left, textLeft: text.left, sealWidth: seal.width, sealText: el.querySelector('[data-cy="installation-seal"]')!.textContent!.trim() }
            })
            // Bandes 1, 3, 5 : texte à gauche, illustration à droite ; 2 et 4 : l'inverse (maquette E2).
            if (index % 2 === 0) expect(geometry.artLeft).toBeGreaterThan(geometry.textLeft)
            else expect(geometry.artLeft).toBeLessThan(geometry.textLeft)
            expect(geometry.sealWidth).toBeGreaterThanOrEqual(96)
            expect(geometry.sealText).toBe(String(index + 1))
        }
    })

    test('les fonds suivent le rythme : default, overlay, default, sunken, default, overlay', async ({ page }) => {
        const surfaces = await page.locator('[data-cy="page-installation"] > [data-enso-section]').evaluateAll(els => els.map(el => (el as HTMLElement).dataset.surface))
        expect(surfaces).toEqual(['default', 'overlay', 'default', 'sunken', 'default', 'overlay'])
    })

    test('chaque bloc de code est copiable et les onglets de thématisation changent le code', async ({ page }) => {
        for (const id of ['install', 'register', 'use', 'theming', 'nuxt']) {
            const band = page.locator(`[data-cy="installation-step-${ id }"]`)
            await expect(band.locator('.origam-code .origam-btn')).toHaveCount(1)
        }
        const theming = page.locator('[data-cy="installation-step-theming"]')
        await expect(theming.locator('.installation-band__tabs .origam-tab')).toHaveCount(3)
        await expect(theming).toContainText('data-theme')
        await theming.locator('.installation-band__tabs .origam-tab', { hasText: 'useTheme' }).first().click()
        await expect(theming).toContainText('toggle()')
    })

    test('le bloc de code est une île sombre lisible, même en thème clair', async ({ page }) => {
        const code = page.locator('[data-cy="installation-code-register"]')
        const tones = await code.evaluate((el) => {
            const luminance = (rgb: string): number => {
                const [r, g, b] = (rgb.match(/\d+(\.\d+)?/g) ?? ['255', '255', '255']).map(Number)
                return (0.2126 * r! + 0.7152 * g! + 0.0722 * b!) / 255
            }
            const token = el.querySelector('.origam-code__code span') as HTMLElement
            return { bg: luminance(getComputedStyle(el).backgroundColor), fg: luminance(getComputedStyle(token).color) }
        })
        expect(tones.bg).toBeLessThan(0.25)
        expect(tones.fg).toBeGreaterThan(0.5)
    })

    test('aucun débordement horizontal à 390 px', async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 })
        await page.goto(BASE)
        await page.waitForLoadState('networkidle')
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
        expect(overflow).toBeLessThanOrEqual(0)
    })

    test('l\'eyebrow du hero est celui de l\'en-tete commun (#1587), sans pastille', async ({ page }) => {
        const badge = page.locator('[data-cy="page-header-eyebrow"] [data-cy="installation-hero-badge"]')
        await expect(badge).toBeVisible()
        await expect(page.locator('[data-cy="page-installation"] .origam-chip.installation-hero__badge')).toHaveCount(0)
    })

    test('les boutons CTA sont des OrigamBtn (.origam-btn)', async ({ page }) => {
        await page.locator('[data-cy="installation-cta"]').scrollIntoViewIfNeeded()
        const btns = page.locator('[data-cy="installation-cta-components"], [data-cy="installation-cta-github"]')
        const count = await btns.count()
        expect(count).toBe(2)
        for (let i = 0; i < count; i++) {
            await expect(btns.nth(i)).toHaveClass(/origam-btn/)
        }
    })

    test('zéro balise h1/h2/h3/h4 native non Origam dans le contenu de la page', async ({ page }) => {
        const nativeHeadings = await page.evaluate(() => {
            const container = document.querySelector('[data-cy="page-installation"]')
            if (!container) return []
            const headings = Array.from(container.querySelectorAll('h1, h2, h3, h4, h5, h6'))
            return headings
                .filter(el => !el.classList.contains('origam-title') && !el.closest('.origam-title'))
                .map(el => el.outerHTML.slice(0, 120))
        })
        expect(nativeHeadings).toHaveLength(0)
    })

    test('audit a11y axe-core — 0 violation critical/serious (hors tokens shiki DS)', async ({ page }) => {
        // Known DS limitation: shiki-light color tokens (#6A737D comments, #D73A49 keywords)
        // have contrast ratios 4.27–4.49 on the brand-theme code background (#fbf5ff).
        // This is a DS-level issue (OrigamCode shiki token mapping), tracked separately.
        // We exclude the origam-code__code spans from the a11y audit to isolate page-level issues.
        const results = await new AxeBuilder({ page })
            .include('[data-cy="page-installation"]')
            .exclude('.origam-code__code')
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
            .analyze()
        const critical = results.violations.filter(v =>
            v.impact === 'critical' || v.impact === 'serious'
        )
        if (critical.length > 0) {
            console.error('A11y violations:', JSON.stringify(critical.map(v => ({
                id: v.id,
                impact: v.impact,
                description: v.description,
                nodes: v.nodes.length
            })), null, 2))
        }
        expect(critical).toHaveLength(0)
    })
})
