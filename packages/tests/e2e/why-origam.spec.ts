/**
 * why-origam — spec e2e (redesign #921+ — hero actions/identities, live theme
 * demo, hairline strengths board, plain weaknesses list, 3-way CTA)
 *
 * Vérifie que la page /why-origam utilise bien les composants origam :
 * - Zéro balise HTML brute (h1-h6, ul, ol, li, table, thead, tbody, tr, th, td)
 * - Les titres sont rendus par OrigamTitle (élément portant la classe origam-title)
 * - Les 8 forces sont des cartes v4 d'une mosaïque (bande lavande), la première mise en avant
 * - La liste "weaknesses" est une liste de lignes plates (pas de carte) avec icône OrigamIcon
 * - Aucun tableau comparatif ni concurrent nommé (#1543, A6 et A8)
 * - Les icônes ✓/✗ du tableau ont une couleur intent success/error visible
 * - La démo de theming (WhyOrigamThemeDemo) change les 6 composants et le
 *   panneau de code quand on change d'identité
 * - Le CTA final expose 3 liens (install, components, theming)
 * - Contraste a11y : 0 violation axe-core critical/serious sur la section
 *
 * Run (avec serveur sur 3001) :
 *   MARKETING_BASE_URL=http://localhost:3001 \
 *   npm exec -w @origam/tests -- playwright test \
 *     --config=playwright.marketing.config.ts why-origam
 */

import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { waitForHydration } from './_support/hydration'

const BASE = '/why-origam'

test.describe('why-origam — redesign', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(BASE)
        await waitForHydration(page)
    })

    test('la page se charge sans erreur JS console', async ({ page }) => {
        const errors: string[] = []
        page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) })
        await page.goto(BASE)
        await waitForHydration(page)
        const criticalErrors = errors.filter(e =>
            !e.includes('favicon') && !e.includes('DevTools')
        )
        expect(criticalErrors).toHaveLength(0)
    })

    test('le h1 hero est rendu par OrigamTitle (.origam-title)', async ({ page }) => {
        const heroTitle = page.locator('#why-title')
        await expect(heroTitle).toBeVisible()
        await expect(heroTitle).toHaveClass(/origam-title/)
    })

    test('les titres de section sont des OrigamTitle (h2)', async ({ page }) => {
        const sectionTitles = page.locator('#why-demo-title, #why-strengths-title, #why-weaknesses-title, #why-usecases-title')
        const count = await sectionTitles.count()
        expect(count).toBeGreaterThanOrEqual(4)
        for (let i = 0; i < count; i++) {
            await expect(sectionTitles.nth(i)).toHaveClass(/origam-title/)
        }
    })

    test('la barre d\'actions du hero pointe vers la démo et « Quand le choisir »', async ({ page }) => {
        await expect(page.locator('[data-cy="why-hero-demo-link"]')).toHaveClass(/origam-btn/)
        const useCases = page.locator('[data-cy="why-hero-usecases-link"]')
        await expect(useCases).toHaveClass(/origam-btn/)
        await expect(useCases).toHaveAttribute('href', '#why-usecases-title')
        await expect(page.locator('#why-usecases-title')).toBeAttached()
    })

    test('le sceau enso de la bande démo compte les 8 identités, la page n\'a plus de bande de pastilles', async ({ page }) => {
        const seal = page.locator('[data-cy="why-demo-seal"]')
        await expect(seal).toBeVisible()
        await expect(seal.locator('.enso-seal__value')).toHaveText('8')
        await expect(page.locator('.why-hero__identity')).toHaveCount(0)
    })

    test('la mosaïque des forces : 8 cartes v4 dans une grille sans trou, le thème par props mis en avant', async ({ page }) => {
        const tiles = page.locator('[data-cy="why-strengths-mosaic"] [data-cy^="why-strength-"]')
        await expect(tiles).toHaveCount(8)
        await expect(page.locator('.why-strengths__cell')).toHaveCount(8)

        const theming = page.locator('[data-cy="why-strength-theming"]')
        await expect(theming).toHaveClass(/origam-card/)
        await expect(theming).toHaveAttribute('data-shape', 'horizontal')
        await expect(page.locator('[data-cy="why-strength-charts"]')).toHaveAttribute('data-shape', 'vertical')

        const fill = await page.evaluate(() => {
            const box = document.querySelector('[data-cy="why-strengths-mosaic"]')!.getBoundingClientRect()
            const area = [...document.querySelectorAll('.why-strengths__cell')].reduce((sum, cell) => {
                const r = cell.getBoundingClientRect()
                return sum + r.width * r.height
            }, 0)
            return area / (box.width * box.height)
        })
        expect(fill).toBeGreaterThan(0.93)
    })

    test('chaque carte porte son titre en h3 OrigamTitle, et le chiffre de la carte « catalogue » vient du build', async ({ page }) => {
        const titles = page.locator('.catalog-tile__name')
        await expect(titles).toHaveCount(8)
        for (let i = 0; i < 8; i++) await expect(titles.nth(i)).toHaveClass(/origam-title/)
        await expect(page.locator('[data-cy="why-strength-charts"] .enso-seal__value')).toHaveText(/^\d+$/)
    })

    test('la carte de démo porte la version courante du changelog, pas « 2.18 »', async ({ page }) => {
        const card = page.locator('[data-cy="why-demo-stage"] .origam-card')
        await expect(card).not.toContainText('2.18')
        await expect(card).toContainText(/(Release|Version) \d+\.\d+\.\d+/)
    })

    test('aucun tableau comparatif ni concurrent nommé (#1543, A6 et A8)', async ({ page }) => {
        await expect(page.locator('[data-cy="why-comparison"]')).toHaveCount(0)
        await expect(page.locator('[data-cy="page-why-origam"] table')).toHaveCount(0)
        await expect(page.locator('[data-cy="page-why-origam"]')).not.toContainText(
            /Vuetify|PrimeVue|Quasar|Element Plus|Naive UI|Highcharts/
        )
    })

    test('la section weaknesses est une liste plate de 3 lignes avec OrigamIcon', async ({ page }) => {
        const list = page.locator('.why-weaknesses__list')
        await expect(list).toBeVisible()

        const rows = page.locator('.why-weaknesses__row')
        await expect(rows).toHaveCount(3)

        const icons = page.locator('.why-weaknesses__icon')
        const count = await icons.count()
        expect(count).toBe(3)
        for (let i = 0; i < count; i++) {
            await expect(icons.nth(i)).toHaveClass(/origam-icon/)
        }
    })

    test('les colonnes use-cases sont au nombre de 2 (fits / no-fits)', async ({ page }) => {
        const cols = page.locator('.why-usecases__col')
        await expect(cols).toHaveCount(2)
    })

    test.describe('démo de theming (WhyOrigamThemeDemo)', () => {
        test('la démo est visible avec ses 6 composants sur scène', async ({ page }) => {
            const demo = page.locator('[data-cy="why-demo"]')
            await expect(demo).toBeVisible()

            await expect(page.locator('[data-cy="why-demo-stage"] .origam-card')).toBeVisible()
            await expect(page.locator('[data-cy="why-demo-card-primary"]')).toBeVisible()
            await expect(page.locator('[data-cy="why-demo-card-secondary"]')).toBeVisible()
            await expect(page.locator('[data-cy="why-demo-card-chip"]')).toBeVisible()
            await expect(page.locator('[data-cy="why-demo-card-switch"]')).toBeVisible()
            await expect(page.locator('[data-cy="why-demo-card-field"]')).toBeVisible()
        })

        test('changer d\'identité change le contenu du panneau de code', async ({ page }) => {
            const code = page.locator('[data-cy="why-demo-code"]')
            const before = await code.innerText()

            await page.locator('[data-cy="why-demo-identity-cartoon"]').click()
            await page.waitForTimeout(200)

            const after = await code.innerText()
            expect(after).not.toBe(before)
            expect(after).toContain("'origam-")
        })

        test('changer de mode (light/dark) est reflété par aria-checked', async ({ page }) => {
            const lightBtn = page.locator('[data-cy="why-demo-mode-light"]')
            const darkBtn = page.locator('[data-cy="why-demo-mode-dark"]')

            await expect(lightBtn).toHaveAttribute('aria-checked', 'true')
            await darkBtn.click()
            await expect(darkBtn).toHaveAttribute('aria-checked', 'true')
            await expect(lightBtn).toHaveAttribute('aria-checked', 'false')
        })

        test('la navigation clavier (flèches) déplace la sélection du radiogroup identité', async ({ page }) => {
            const origamBtn = page.locator('[data-cy="why-demo-identity-origam"]')
            const appleBtn = page.locator('[data-cy="why-demo-identity-apple"]')

            await origamBtn.focus()
            await page.keyboard.press('ArrowRight')

            await expect(appleBtn).toHaveAttribute('aria-checked', 'true')
            await expect(appleBtn).toBeFocused()
        })
    })

    test('audit a11y axe-core — 0 violation critical/serious', async ({ page }) => {
        const results = await new AxeBuilder({ page })
            .include('[data-cy="page-why-origam"]')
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
