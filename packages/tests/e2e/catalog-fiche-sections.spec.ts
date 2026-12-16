/**
 * catalog-fiche-sections.spec.ts — fiches `[slug]` en vraies sections + sommaire « rail d'encre » (#1621, #1617)
 *
 * ⛔ Vise le site Nuxt servi (build de production), jamais Histoire. Lit la base : sans Postgres semé,
 * `/api/reference/**` répond 503.
 *
 * Contrat :
 *  - chaque fiche est une suite de bandes `EnsoSection` titrées (eyebrow doré + h2) dont les fonds alternent
 *    `default` / `overlay` (le playground est posé sur `sunken`) ; le sommaire en liste exactement les bandes ;
 *  - rail (≥ 1025 px) : l'item lu porte `aria-current`, la graisse 700 et la marque dorée ; il suit le défilement
 *    et l'encre (`--p`) monte jusqu'à lui ;
 *  - 390 px : le rail disparaît, une bande de puces collante prend le relais (item actif souligné d'un trait doré,
 *    progression en trait horizontal) ;
 *  - focus visible de 3 px ; transitions coupées sous `prefers-reduced-motion: reduce` ;
 *  - aucun sommaire sous 3 bandes ;
 *  - le lien « Source » des 8 familles pointe vers le dépôt lu dans `MARKETING_DEFAULTS.githubRepo`.
 */

import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

const RICH = { route: 'components', slug: 'btn', family: 'component' }
const MEDIUM = { route: 'types', slug: 'always', family: 'type' }
const SHORT = { route: 'types', slug: 'activator-target', family: 'type' }

const REPO = 'https://github.com/Elyseranet/origam/blob/main/'

const FAMILIES = [
    { kind: 'component', route: 'components' },
    { kind: 'composable', route: 'composables' },
    { kind: 'directive', route: 'directives' },
    { kind: 'enum', route: 'enums' },
    { kind: 'interface', route: 'interfaces' },
    { kind: 'type', route: 'types' },
    { kind: 'util', route: 'utils' },
    { kind: 'const', route: 'consts' }
] as const

async function open (page: Page, route: string, slug: string, mode: 'light' | 'dark' = 'light'): Promise<void> {
    const baseURL = test.info().project.use.baseURL!
    await page.context().addCookies([
        { name: 'origam-theme', value: 'origam', url: baseURL },
        { name: 'origam-mode', value: mode, url: baseURL }
    ])
    await page.goto(`/${ route }/${ slug }`, { waitUntil: 'load' })
    await page.locator('[data-cy="catalog-fiche"]').waitFor({ state: 'attached', timeout: 30_000 })
    await page.evaluate(() => document.fonts.ready)
    // Nuxt remet la page en haut à la fin de la navigation initiale : un défilement posé avant la fin de
    // l'hydratation est annulé (mesuré, 390 px, scripts ralentis : strip à 72 px, puis scrollY 0 et strip à 471 px, sa
    // place naturelle). On n'agit donc qu'une fois l'hydratation finie, comme un lecteur qui défile après le chargement.
    await page.waitForFunction(() => {
        const w = window as unknown as { useNuxtApp?: () => { isHydrating: boolean } }
        return w.useNuxtApp !== undefined && !w.useNuxtApp().isHydrating
    }, undefined, { timeout: 30_000 })
}

for (const mode of ['light', 'dark'] as const) {
    test.describe(`sections — ${ mode }`, () => {
        for (const target of [RICH, MEDIUM]) {
            test(`${ target.route }/${ target.slug } : bandes titrées, fonds alternés, sommaire = bandes`, async ({ page }) => {
                await page.setViewportSize({ width: 1440, height: 900 })
                await open(page, target.route, target.slug, mode)

                const bands = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('[data-cy="catalog-fiche"] > [data-enso-section]')].map(band => ({
                    id: band.id,
                    surface: band.dataset.surface,
                    eyebrows: band.querySelectorAll('.catalog-band__eyebrow.home-eyebrow').length,
                    h2: [...band.querySelectorAll('.catalog-band__header h2')].map(h => h.id),
                    labelledby: band.getAttribute('aria-labelledby')
                })))
                expect(bands.length).toBeGreaterThanOrEqual(3)
                bands.forEach((band, index) => {
                    const expected = band.id === 'section-playground' ? 'sunken' : index % 2 === 0 ? 'default' : 'overlay'
                    expect(band.surface, band.id).toBe(expected)
                    expect(band.eyebrows, band.id).toBe(1)
                    expect(band.h2, band.id).toEqual([band.labelledby])
                })

                const tocIds = await page.locator(`[data-cy="${ target.family }-toc-link"]`).evaluateAll(links => links.map(a => a.getAttribute('href')!.slice(1)))
                expect(tocIds).toEqual(bands.map(b => b.id))
            })
        }

        test('composants : les huit bandes du modèle, dans l\'ordre', async ({ page }) => {
            await page.setViewportSize({ width: 1440, height: 900 })
            await open(page, RICH.route, RICH.slug, mode)

            const labels = (await page.locator('[data-cy="component-toc-link"]').allTextContents()).map(l => l.trim())
            expect(labels).toEqual(['Preview', 'Structure', 'API', 'Customize', 'Accessibility', 'Try it', 'Usage', 'Ecosystem'])
        })
    })
}

test.describe('rail d\'encre — 1440 px', () => {
    test.use({ viewport: { width: 1440, height: 900 } })

    test('l\'item lu suit le défilement : aria-current, graisse 700, marque dorée, encre', async ({ page }) => {
        await open(page, RICH.route, RICH.slug)

        const links = page.locator('[data-cy="component-toc"] [data-cy="component-toc-link"]')
        await expect(page.locator('[data-cy="component-toc-strip"]')).toBeHidden()
        await expect(links.first()).toHaveAttribute('aria-current', 'location')

        const n = await links.count()
        for (const [index, id] of [[1, 'section-anatomy'], [2, 'section-api'], [5, 'section-playground']] as const) {
            await page.evaluate((target) => {
                const band = document.getElementById(target)!
                window.scrollTo({ top: band.getBoundingClientRect().top + window.scrollY + 200, behavior: 'instant' })
            }, id)
            await expect(links.nth(index)).toHaveAttribute('aria-current', 'location')
            await expect(page.locator('[data-cy="component-toc"] [aria-current]')).toHaveCount(1)

            const read = await links.nth(index).evaluate((a) => {
                const list = a.closest('ol')!
                return {
                    weight: getComputedStyle(a).fontWeight,
                    tick: getComputedStyle(a, '::before').backgroundImage,
                    p: parseFloat(getComputedStyle(list).getPropertyValue('--p'))
                }
            })
            expect(read.weight).toBe('700')
            expect(read.tick).toContain('gold-tick')
            expect(read.p).toBeCloseTo((index + 1) / n, 3)
        }
        // Les autres items n'ont ni la marque dorée ni la graisse.
        const others = await links.evaluateAll(as => as.filter(a => !a.hasAttribute('aria-current')).map(a => `${ getComputedStyle(a).fontWeight }|${ getComputedStyle(a, '::before').content }`))
        others.forEach(o => expect(o).toBe('400|none'))
    })

    test('focus visible de 3 px sur un item du rail', async ({ page }) => {
        await open(page, RICH.route, RICH.slug)
        const link = page.locator('[data-cy="component-toc-link"]').nth(3)
        await link.focus()
        await page.keyboard.press('Shift+Tab')
        await page.keyboard.press('Tab')
        await expect(link).toBeFocused()
        const outline = await link.evaluate(a => ({ width: getComputedStyle(a).outlineWidth, style: getComputedStyle(a).outlineStyle }))
        expect(outline).toEqual({ width: '3px', style: 'solid' })
    })

    test('transitions de l\'encre coupées sous prefers-reduced-motion', async ({ page }) => {
        const duration = () => page.locator('[data-cy="component-toc"] ol').evaluate(list => getComputedStyle(list, '::after').transitionDuration)

        await page.emulateMedia({ reducedMotion: 'no-preference' })
        await open(page, RICH.route, RICH.slug)
        expect(await duration()).not.toBe('0s')

        await page.emulateMedia({ reducedMotion: 'reduce' })
        // Le reset global de `prefers-reduced-motion` pose 0,00001 s, pas 0.
        expect(parseFloat(await duration())).toBeLessThan(0.001)
    })
})

test.describe('bande de puces — 390 px', () => {
    test.use({ viewport: { width: 390, height: 844 } })

    test('le rail disparaît, la bande reste collée et suit la section lue', async ({ page }) => {
        await open(page, RICH.route, RICH.slug)

        await expect(page.locator('[data-cy="component-toc"]')).toBeHidden()
        const strip = page.locator('[data-cy="component-toc-strip"]')
        await expect(strip).toBeVisible()
        expect(await strip.evaluate(s => getComputedStyle(s).position)).toBe('sticky')

        await page.evaluate(() => {
            const band = document.getElementById('section-api')!
            window.scrollTo({ top: band.getBoundingClientRect().top + window.scrollY + 300, behavior: 'instant' })
        })
        const active = strip.locator('[aria-current]')
        await expect(active).toHaveCount(1)
        await expect(active).toHaveText('API')

        const top = await strip.evaluate(s => Math.round(s.getBoundingClientRect().top))
        // Collée sous la barre du site : à son `top` calculé (la hauteur de la barre), jamais derrière elle.
        const stuckAt = await strip.evaluate(s => Math.round(parseFloat(getComputedStyle(s).top)))
        expect(stuckAt).toBeGreaterThan(0)
        expect(top).toBe(stuckAt)

        const read = await active.evaluate(a => ({
            weight: getComputedStyle(a).fontWeight,
            underline: getComputedStyle(a, '::after').backgroundImage,
            p: parseFloat(getComputedStyle(a.closest('nav')!).getPropertyValue('--p')),
            progress: getComputedStyle(a.closest('nav')!, '::after').clipPath
        }))
        expect(read.weight).toBe('700')
        expect(read.underline).toContain('brush-gold')
        expect(read.p).toBeCloseTo(3 / 8, 3)
        expect(read.progress).toContain('inset')
    })

    test('aucun débordement horizontal', async ({ page }) => {
        await open(page, RICH.route, RICH.slug)
        expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0)
    })
})

test.describe('familles liées : dans la bande Écosystème', () => {
    test('une fiche de type (sans bande Ecosystem propre) reçoit une bande Écosystème en dernier, qui porte l\'encart', async ({ page }) => {
        await page.setViewportSize({ width: 1440, height: 900 })
        await open(page, MEDIUM.route, MEDIUM.slug)

        const last = page.locator('[data-cy="catalog-fiche"] > [data-enso-section]').last()
        await expect(last).toHaveAttribute('id', 'section-ecosystem')
        await expect(last.locator('[data-cy="catalog-related"]')).toHaveCount(1)
        await expect(page.locator(`[data-cy="${ MEDIUM.family }-toc-link"]`).last()).toHaveText('Ecosystem')
    })
})

test.describe('sous trois bandes : aucun sommaire', () => {
    test('une fiche de deux bandes n\'a ni rail ni bande de puces', async ({ page }) => {
        await page.setViewportSize({ width: 1440, height: 900 })
        await open(page, SHORT.route, SHORT.slug)

        expect(await page.locator('[data-cy="catalog-fiche"] > [data-enso-section]').count()).toBeLessThan(3)
        await expect(page.locator(`[data-cy="${ SHORT.family }-toc"]`)).toHaveCount(0)
        await expect(page.locator(`[data-cy="${ SHORT.family }-toc-strip"]`)).toHaveCount(0)
    })
})

test.describe('lien Source (#1617)', () => {
    for (const family of FAMILIES) {
        test(`${ family.kind } : « Source » pointe vers le dépôt de la constante, jamais origam-io`, async ({ page }) => {
            const rows: { slug: string, parentSlug?: string | null }[] = await (await page.request.get(`/api/reference/${ family.kind }`)).json()
            let slug = rows[0].slug
            for (const row of rows.slice(0, 40)) {
                const doc = await (await page.request.get(`/api/reference/${ family.kind }/${ row.slug }`)).json()
                // Composants et directives bâtissent l'URL depuis leur nom ; les composables et les autres catégories lisent `sourceFile` (#1633).
                const hasLink = ['component', 'directive'].includes(family.kind) || doc.sourceFile
                if (hasLink) {
                    slug = row.slug
                    break
                }
            }
            await open(page, family.route, slug)

            const href = await page.locator(`[data-cy="${ family.kind }-source-link"]`).getAttribute('href')
            expect(href).toContain(REPO)
            expect(href).not.toContain('origam-io')
        })
    }

    // #1633 — un composable dont le fichier n'existe plus n'a pas de chemin connu : pas de lien, plutôt qu'un lien mort.
    // La fiche est cherchée dans les données servies, jamais figée : `use-active`, qui servait ici, a été masquée par #1772.
    // #1936 — mesuré : les fixtures commitées (`seed/composable.json`, 142 entrées) n'ont AUCUN composable sans `source_file`, donc sur une base
    // fraîchement semée ce chemin n'est pas exercé (la base partagée en avait, restes périmés, d'où un vert trompeur). Désactivé de façon
    // CONSTANTE, pas sur une sonde d'exécution : à réactiver quand une donnée (ou un test de composant) couvre #1633.
    test('composable sans fichier source connu : pas de lien Source', async ({ page }) => {
        test.fixme(true, '#1633 non couvert : aucune entrée de composable sans source_file dans les fixtures — voir #1936')
        const rows: { slug: string }[] = await (await page.request.get('/api/reference/composable')).json()
        let slug: string | undefined
        for (const row of rows) {
            const doc = await (await page.request.get(`/api/reference/composable/${ row.slug }`)).json()
            if (!doc.sourceFile) {
                slug = row.slug
                break
            }
        }
        expect(slug, `#1936 : au moins un des ${ rows.length } composables servis doit avoir un sourceFile vide, sinon le chemin #1633 n'est plus exercé par les données`).toBeDefined()
        await open(page, 'composables', slug!)
        await expect(page.locator('[data-cy="composable-source-link"]')).toHaveCount(0)
    })

    test('composable : le lien Source garde la casse réelle du fichier (useColorEffect)', async ({ page }) => {
        await open(page, 'composables', 'use-color-effect')
        const href = await page.locator('[data-cy="composable-source-link"]').getAttribute('href')
        expect(href).toContain('/composables/Commons/colorEffect.composable.ts')
    })
})

// #1772 — mesuré sur le build servi : l'API répond 404 et la page rend son état « introuvable » en HTTP 200 (#855).
test.describe('#1772 — use-active et use-hover fusionnés dans use-state-flag', () => {
    for (const merged of ['use-active', 'use-hover']) {
        test(`/composables/${ merged } n'est plus servie`, async ({ page }) => {
            expect((await page.request.get(`/api/reference/composable/${ merged }`)).status()).toBe(404)
            const res = await page.goto(`/composables/${ merged }`, { waitUntil: 'load' })
            expect(res?.status()).toBe(200)
            await expect(page.locator('[data-cy="composable-not-found"]')).toBeVisible()
            await expect(page.locator('[data-cy="catalog-fiche"]')).toHaveCount(0)
        })
    }

    test('/composables/use-state-flag affiche sa fiche', async ({ page }) => {
        await open(page, 'composables', 'use-state-flag')
        await expect(page.locator('[data-cy="composable-not-found"]')).toHaveCount(0)
        await expect(page.locator('[data-cy="catalog-fiche"]')).toBeVisible()
    })
})
