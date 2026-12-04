/**
 * catalog-fiche-a11y.spec.ts — axe sur la page entiere des fiches du catalogue (#1776)
 *
 * ⛔ Vise le site Nuxt servi (build de production), jamais Histoire. Lit la base : sans Postgres seme,
 * `/api/reference/**` repond 503.
 *
 * Contrat : 0 violation critical / serious sur la fiche /components/btn et sur une fiche de 5 autres
 * familles, en clair et en sombre, a 1440 px et 390 px. Releves a l'origine du ticket :
 *  - `aria-tooltip-name` : des `role="tooltip"` sans nom accessible ;
 *  - `color-contrast` sur `.catalog-prev-next__cross` (sombre, 390 px).
 */

import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

import { requireMarketingDb } from './_support/require-marketing-db'

requireMarketingDb()

const FICHES = [
    { route: 'components', slug: 'btn' },
    { route: 'composables', kind: 'composable' },
    { route: 'directives', kind: 'directive' },
    { route: 'enums', kind: 'enum' },
    { route: 'interfaces', kind: 'interface' },
    { route: 'types', kind: 'type' }
] as const

const MODES = ['light', 'dark'] as const
const VIEWPORTS = [{ width: 1440, height: 900 }, { width: 390, height: 844 }] as const

interface ICatalogRow { slug: string; parentSlug?: string | null }

async function openFiche (page: Page, fiche: typeof FICHES[number], mode: typeof MODES[number]): Promise<string> {
    const baseURL = test.info().project.use.baseURL!
    let slug = 'slug' in fiche ? fiche.slug : ''
    if (!slug && 'kind' in fiche) {
        const rows: ICatalogRow[] = await (await page.request.get(`/api/reference/${ fiche.kind }`)).json()
        slug = rows.filter(r => !r.parentSlug)[Math.min(5, rows.length - 1)].slug
    }
    await page.context().addCookies([
        { name: 'origam-theme', value: 'origam', url: baseURL },
        { name: 'origam-mode', value: mode, url: baseURL }
    ])
    await page.goto(`/${ fiche.route }/${ slug }`, { waitUntil: 'load' })
    await page.locator('[data-cy="enso-page-header"]').waitFor({ state: 'visible', timeout: 30_000 })
    await page.evaluate(() => document.fonts.ready)
    // le playground se monte cote client : on attend qu'il soit la avant de mesurer
    await page.waitForTimeout(2500)
    return slug
}

test.describe('fiches du catalogue — axe page entiere (#1776)', () => {
    test.setTimeout(120_000)

    for (const fiche of FICHES) {
        for (const mode of MODES) {
            for (const viewport of VIEWPORTS) {
                test(`${ fiche.route } — ${ mode } — ${ viewport.width }px : 0 violation critical / serious`, async ({ page }) => {
                    await page.setViewportSize(viewport)
                    const slug = await openFiche(page, fiche, mode)

                    const results = await new AxeBuilder({ page })
                        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
                        // regle experimentale (label-in-name), hors du perimetre de #1776 : suivie a part
                        .disableRules(['label-content-name-mismatch'])
                        .analyze()
                    const blocking = results.violations.filter(v => v.impact === 'critical' || v.impact === 'serious')

                    expect(
                        blocking.map(v => `${ fiche.route }/${ slug } ${ v.id }: ${ v.nodes.map(n => n.target.join(' ')).join(' | ') }`)
                    ).toEqual([])
                })
            }
        }
    }
})
