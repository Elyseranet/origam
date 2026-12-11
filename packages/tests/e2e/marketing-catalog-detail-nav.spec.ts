/**
 * marketing-catalog-detail-nav.spec.ts — la navigation des fiches de détail du
 * catalogue (#1032) : encart « même sujet », précédent / suivant, fil d'Ariane
 * à menu de catégorie.
 *
 * ⛔ Ce fichier vise le site Nuxt (`baseURL` de la config marketing), jamais
 * Histoire — il figure donc dans `MARKETING_SPEC_PATTERNS` ET dans la liste
 * verte (cf. `e2e/_support/marketing-specs.const.ts`). Il lit la base : sans
 * Postgres semé, `/api/reference/**` répond 503.
 *
 * ── Ce qui est épinglé, et pourquoi ─────────────────────────────────────
 *  1. prev / next == l'ordre de l'INDEX, pour les 2 654 entrées des 8
 *     catégories. L'ordre est recalculé ICI depuis les mêmes routes publiques
 *     que lit chaque page d'index (catalogue + catégories), de façon
 *     indépendante du code serveur testé.
 *  2. L'encart ne lit que des relations stockées, dans les deux sens, et
 *     ignore le bruit `extends`.
 *  3. Un nom de relation de constante (`OrigamBtn`) se résout vers `btn`
 *     par le NOM DE FICHIER SOURCE — et ne devine jamais.
 *  4. Le menu de catégorie se pilote au clavier.
 *  5. 390 px : sélecteur de catégorie et ← / → visibles en texte, aucun
 *     débordement horizontal, aucun élément flottant venant de ces blocs.
 */

import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { waitForHydration } from './_support/hydration'

/** Requêtes /neighbours simultanées par lot (#1804). */
const NEIGHBOURS_BATCH = 8
/** Tranches par catégorie (#1804) : chaque test reste sous les 30 s par défaut, la couverture reste exhaustive. */
const NEIGHBOURS_SLICES = 4
const KINDS = ['component', 'composable', 'directive', 'enum', 'interface', 'type', 'util', 'const'] as const

interface ICatalogRow { slug: string; parentSlug?: string | null; category?: string; domain?: string }
interface INeighbourCard { slug: string; name: string; category: string | null; descriptionKey: string | null; descriptionFallback: string | null }
interface INeighbours {
    category: string | null
    prev: INeighbourCard | null
    next: INeighbourCard | null
    related: Array<{ kind: string; entries: Array<{ slug: string; name: string }> }>
}

/**
 * L'ordre que la page d'index AFFICHE — réécrit depuis les index.vue :
 * composable groupé par `domain` trié en JS, directive à plat, les autres
 * groupés par les catégories de l'API.
 */
function indexOrder (kind: string, catalog: ICatalogRow[], categories: string[]): string[] {
    if (kind === 'directive') return catalog.map(e => e.slug)

    if (kind === 'composable') {
        const domains = [...new Set(catalog.map(e => e.domain))].sort()

        return domains.flatMap(d => catalog.filter(e => e.domain === d).map(e => e.slug))
    }

    const top = catalog.filter(e => !e.parentSlug)

    return categories.flatMap(c => top.filter(e => e.category === c).map(e => e.slug))
}

test.describe('Navigation des fiches de détail (#1032)', () => {
    test.describe('ordre prev / next == ordre de l’index', () => {
        for (const kind of KINDS) for (let slice = 0; slice < NEIGHBOURS_SLICES; slice++) {
            test(`catégorie ${kind} (tranche ${slice + 1}/${NEIGHBOURS_SLICES})`, async ({ request }) => {
                // #1804 — une requête par fiche, non mise en cache, ~20-28 ms de CPU serveur chacune : 1 017 interfaces
                // en un seul test dépassent les 30 s par défaut (30,0 s mesuré). Chaque kind est donc coupé en tranches
                // entrelacées (index % 4) : toutes les fiches restent vérifiées, aucun délai relevé.
                const catalog: ICatalogRow[] = await (await request.get(`/api/reference/${kind}`)).json()
                const categories: string[] = await (await request.get(`/api/reference/categories/${kind}`)).json()
                const order = indexOrder(kind, catalog, categories)

                expect(order.length).toBeGreaterThan(0)

                const wrong: string[] = []
                // Un slug qui commence par « - » (`-t-not-a-union`) est refusé par `assertSlug` — il n'a pas de fiche.
                const checkable = [...order.entries()].filter(([i, slug]) => i % NEIGHBOURS_SLICES === slice && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))

                for (let from = 0; from < checkable.length; from += NEIGHBOURS_BATCH) {
                    await Promise.all(checkable.slice(from, from + NEIGHBOURS_BATCH).map(async ([i, slug]) => {
                        const body: INeighbours = await (await request.get(`/api/reference/neighbours/${kind}/${slug}`)).json()
                        const want = [order[i - 1] ?? null, order[i + 1] ?? null]
                        const got = [body.prev?.slug ?? null, body.next?.slug ?? null]

                        if (got[0] !== want[0] || got[1] !== want[1]) wrong.push(`${slug}: got ${got} want ${want}`)
                    }))
                }

                expect(wrong).toEqual([])
            })
        }

        test('un sous-composant a pour voisins ses frères, jamais un composant principal', async ({ request }) => {
            const body: INeighbours = await (await request.get('/api/reference/neighbours/component/bracket-match')).json()

            // Ordre des relations `family` du parent : round, match, competitor.
            expect(body.prev?.slug).toBe('bracket-round')
            expect(body.next?.slug).toBe('bracket-competitor')

            const catalog: ICatalogRow[] = await (await request.get('/api/reference/component')).json()
            const subs = new Set(catalog.filter(e => e.parentSlug).map(e => e.slug))

            const main: INeighbours = await (await request.get('/api/reference/neighbours/component/btn')).json()

            expect(subs.has(main.prev?.slug ?? '')).toBe(false)
            expect(subs.has(main.next?.slug ?? '')).toBe(false)
        })
    })

    test.describe('encart « même sujet » — relations stockées, dans les deux sens', () => {
        test('composant : lecture inverse des interfaces, types, enums, directives', async ({ request }) => {
            const body: INeighbours = await (await request.get('/api/reference/neighbours/component/btn')).json()
            const kinds = body.related.map(g => g.kind)

            for (const kind of ['interface', 'type', 'enum', 'directive', 'const']) expect(kinds).toContain(kind)

            expect(body.related.find(g => g.kind === 'interface')?.entries.map(e => e.slug)).toContain('i-btn-props')
            expect(body.related.find(g => g.kind === 'directive')?.entries.map(e => e.slug)).toContain('ripple')
        })

        test('interface : sens direct, vers les composants qu’elle sert, sans bruit extends', async ({ request }) => {
            const body: INeighbours = await (await request.get('/api/reference/neighbours/interface/i-btn-props')).json()

            expect(body.related.map(g => g.kind)).toEqual(['component'])
            expect(body.related[0].entries.map(e => e.slug)).toContain('btn')
        })

        test('constante : le nom de relation OrigamBtn se résout vers `btn` ; un nom non résoluble est écarté', async ({ request }) => {
            const body: INeighbours = await (await request.get('/api/reference/neighbours/const/delay-ripple')).json()

            expect(body.related.find(g => g.kind === 'component')?.entries.map(e => e.slug)).toContain('btn')

            // Aucun groupe ne contient d'entrée sans slug : pas de lien deviné.
            for (const group of body.related) {
                for (const entry of group.entries) expect(entry.slug).toMatch(/^[a-z0-9-]+$/)
            }
        })

        test('util : aucune relation inter-catégories, donc aucun encart', async ({ request }) => {
            const body: INeighbours = await (await request.get('/api/reference/neighbours/util/date')).json()

            expect(body.related).toEqual([])
        })

        test('slug inconnu : 404, pas de 500', async ({ request }) => {
            const res = await request.get('/api/reference/neighbours/component/zzz-inconnu')

            expect(res.status()).toBe(404)
        })
    })

    test.describe('page /components/btn', () => {
        test('l’encart porte les liens justes, et ils mènent à la fiche', async ({ page }) => {
            await page.goto('/components/btn')
            await waitForHydration(page)

            const link = page.locator('[data-cy="catalog-related-link-interface-i-btn-props"]')

            await expect(page.locator('[data-cy="catalog-related"]')).toBeVisible()
            await expect(link).toHaveAttribute('href', '/interfaces/i-btn-props')
            await expect(page.locator('[data-cy="catalog-related-link-directive-ripple"]')).toHaveAttribute('href', '/directives/ripple')

            await link.click()
            await expect(page).toHaveURL(/\/interfaces\/i-btn-props$/)
            await expect(page.locator('[data-cy="catalog-related-link-component-btn"]')).toHaveAttribute('href', '/components/btn')
        })

        test('précédent / suivant suivent l’index et se répondent', async ({ page }) => {
            await page.goto('/components/btn')
            await waitForHydration(page)

            const next = page.locator('[data-cy="catalog-next"]')
            const prev = page.locator('[data-cy="catalog-prev"]')

            await expect(prev).toHaveAttribute('href', '/components/snackbar')
            await expect(next).toHaveAttribute('href', '/components/checkbox')
            await expect(next).toHaveAttribute('rel', 'next')

            await next.click()
            await expect(page).toHaveURL(/\/components\/checkbox$/)
            await expect(page.locator('[data-cy="catalog-prev"]')).toHaveAttribute('href', '/components/btn')
        })

        test('sous-composant : frères, et fil d’Ariane à trois maillons', async ({ page }) => {
            await page.goto('/components/bracket-match')
            await waitForHydration(page)

            await expect(page.locator('[data-cy="catalog-prev"]')).toHaveAttribute('href', '/components/bracket-round')
            await expect(page.locator('[data-cy="catalog-next"]')).toHaveAttribute('href', '/components/bracket-competitor')
            await expect(page.locator('[data-cy="component-breadcrumb-parent-bracket"]')).toHaveAttribute('href', '/components/bracket')
        })
    })

    test('OrigamBreadcrumbItem : le href RENDU est une chaîne de chemin, jamais « [object Object] »', async ({ page }) => {
        await page.goto('/components/bracket-match')
        await waitForHydration(page)

        const rendered = await page.locator('.catalog-breadcrumb a[href]').evaluateAll(els => els.map(el => el.getAttribute('href')))

        expect(rendered.length).toBeGreaterThan(0)

        for (const href of rendered) {
            expect(href).not.toContain('object')
            expect(href).toMatch(/^\//)
        }
    })

    test('fiche sans voisin ni relation : aucun bloc vide', async ({ page }) => {
        await page.goto('/utils/date')
        await waitForHydration(page)

        await expect(page.locator('[data-cy="catalog-related"]')).toHaveCount(0)
        await expect(page.locator('[data-cy="catalog-prev-next"]')).toBeVisible()
    })

    test.describe('menu de catégorie du fil d’Ariane', () => {
        test('se pilote au clavier et mène à une autre catégorie', async ({ page }) => {
            await page.goto('/components/btn')
            await waitForHydration(page)

            const trigger = page.locator('[data-cy="component-breadcrumb-catalog"]')

            await trigger.focus()
            await page.keyboard.press('Enter')

            const items = page.locator('[data-cy^="breadcrumb-category-"]')

            await expect(items).toHaveCount(8)
            await expect(page.locator('[data-cy="breadcrumb-category-type"]')).toHaveText(/Types/)
            await expect(page.locator('[data-cy="breadcrumb-category-type"]')).toHaveAttribute('href', '/types')

            // Échap referme et rend le focus au déclencheur.
            await page.keyboard.press('Escape')
            await expect(items.first()).toBeHidden()
            await expect(trigger).toBeFocused()

            // Entrée sur le déclencheur, puis navigation aux flèches jusqu'à « Types ».
            await page.keyboard.press('Enter')
            await expect(items.first()).toBeVisible()

            for (let i = 0; i < 12; i++) {
                const focused = await page.evaluate(() => document.activeElement?.getAttribute('data-cy') ?? '')

                if (focused === 'breadcrumb-category-type') break

                await page.keyboard.press('ArrowDown')
            }

            await expect(page.locator('[data-cy="breadcrumb-category-type"]')).toBeFocused()
            await page.keyboard.press('Enter')
            await expect(page).toHaveURL(/\/types$/)
        })
    })

    test.describe('mobile 390 px', () => {
        test.use({ viewport: { width: 390, height: 844 } })

        for (const path of ['/components/btn', '/interfaces/i-btn-props']) {
            test(`${path} : sélecteur de catégorie et ← / → en texte, sans défilement horizontal`, async ({ page }) => {
                await page.goto(path)
                await waitForHydration(page)

                const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)

                expect(overflow).toBe(0)

                const trigger = page.locator('[data-cy$="-breadcrumb-catalog"]')

                await expect(trigger).toBeVisible()
                expect((await trigger.innerText()).trim().length).toBeGreaterThan(2)

                const bar = page.locator('[data-cy="catalog-prev-next"]')

                await bar.scrollIntoViewIfNeeded()
                await expect(bar).toBeVisible()

                for (const cy of ['catalog-prev', 'catalog-next']) {
                    const btn = page.locator(`[data-cy="${cy}"]`)

                    await expect(btn).toBeVisible()
                    expect((await btn.innerText()).trim().length).toBeGreaterThan(4)
                }

                // Aucun de nos blocs n'est flottant : pas de bouton fixe.
                const fixed = await page.evaluate(() => {
                    const hosts = document.querySelectorAll('[data-cy="catalog-prev-next"] *, [data-cy="catalog-related"] *, .catalog-breadcrumb *')

                    return [...hosts].filter(el => getComputedStyle(el).position === 'fixed').length
                })

                expect(fixed).toBe(0)
            })
        }
    })

    test.describe('accessibilité (axe, périmètre des blocs ajoutés)', () => {
        for (const path of ['/components/btn', '/interfaces/i-btn-props', '/components/bracket-match']) {
            test(`${path} : 0 violation`, async ({ page }) => {
                await page.goto(path)
                await waitForHydration(page)
                await page.locator('[data-cy="catalog-prev-next"]').scrollIntoViewIfNeeded()

                const results = await new AxeBuilder({ page })
                    .include('.catalog-breadcrumb')
                    .include('[data-cy="catalog-related"]')
                    .include('[data-cy="catalog-prev-next"]')
                    .analyze()

                expect(results.violations.map(v => `${v.id}: ${v.nodes.length}`)).toEqual([])
            })
        }
    })
})

test.describe('En-tête et navigation des pages de feature (#1700)', () => {
    test('l’API des voisins renvoie le groupe d’index et la description de chaque voisin', async ({ request }) => {
        const body: INeighbours = await (await request.get('/api/reference/neighbours/component/btn')).json()

        expect(body.category).toBe('Form & Input')
        expect(body.prev).toMatchObject({ slug: 'snackbar', category: 'Feedback & Status' })
        expect(body.next).toMatchObject({ slug: 'checkbox', category: 'Form & Input' })
        expect(body.next?.descriptionFallback?.length).toBeGreaterThan(10)

        // Un composable est groupé par DOMAINE, pas par catégorie.
        const composable: INeighbours = await (await request.get('/api/reference/neighbours/composable/use-color')).json()

        expect(composable.category).toBe('Commons')
    })

    test('fiche : le nav dit « dans les composants », jamais « famille », et chaque cellule est UN lien', async ({ page }) => {
        await page.goto('/components/btn')
        await waitForHydration(page)

        const nav = page.locator('[data-cy="catalog-prev-next"]')
        const label = await nav.getAttribute('aria-label')

        expect(label).toMatch(/components/i)
        expect(label).not.toMatch(/famil/i)

        for (const cy of ['catalog-prev', 'catalog-next']) {
            const cell = page.locator(`[data-cy="${cy}"]`)

            await expect(cell.locator('a')).toHaveCount(0)
            // Le nom accessible est le texte visible (label-content-name-mismatch) : pas d'aria-label.
            await expect(cell).not.toHaveAttribute('aria-label', /.*/)
            await expect(cell).toContainText(/Snackbar|Checkbox/)
            await expect(cell.locator('.catalog-prev-next__category')).not.toBeEmpty()
            await expect(cell.locator('.catalog-prev-next__description')).not.toBeEmpty()
        }

        // Snackbar est d’un autre groupe que Btn, Checkbox du même.
        await expect(page.locator('[data-cy="catalog-prev"] [data-cy="catalog-other-category"]')).toBeVisible()
        await expect(page.locator('[data-cy="catalog-next"] [data-cy="catalog-other-category"]')).toHaveCount(0)
    })

    test('fiche : <link rel="prev|next"> dans le head, les mêmes que les liens de la page', async ({ page }) => {
        await page.goto('/components/btn')
        await waitForHydration(page)

        const heads = await page.evaluate(() => ['prev', 'next'].map(rel => document.head.querySelector(`link[rel="${rel}"]`)?.getAttribute('href') ?? null))

        expect(heads).toEqual(['/components/snackbar', '/components/checkbox'])
        await expect(page.locator('[data-cy="catalog-prev"]')).toHaveAttribute('href', heads[0]!)
        await expect(page.locator('[data-cy="catalog-next"]')).toHaveAttribute('href', heads[1]!)
    })

    test('liste : voisin = catégorie suivante dans l’ordre du catalogue, pas de précédent pour la première', async ({ page }) => {
        await page.goto('/components')
        await waitForHydration(page)

        await expect(page.locator('[data-cy="catalog-prev-next"]')).toHaveAttribute('aria-label', /features/i)
        await expect(page.locator('[data-cy="catalog-prev"]')).toHaveCount(0)
        await expect(page.locator('[data-cy="catalog-next"]')).toHaveAttribute('href', '/composables')
        await expect(page.locator('[data-cy="catalog-next"]')).toHaveAttribute('rel', 'next')

        await page.goto('/utils')

        await waitForHydration(page)
        await expect(page.locator('[data-cy="catalog-next"]')).toHaveCount(0)
        await expect(page.locator('[data-cy="catalog-prev"]')).toHaveAttribute('href', '/consts')
    })

    test('le même fil d’Ariane sur la liste et sur la fiche', async ({ page }) => {
        const crumbs = async (path: string, kind: string) => {
            await page.goto(path)
            await waitForHydration(page)

            const text = await page.locator(`[data-cy="${kind}-breadcrumb"]`).innerText()

            return text.split(/\s*\/\s*|\n+/).map(part => part.trim()).filter(Boolean)
        }

        expect(await crumbs('/components', 'component')).toEqual(['Home', 'Features', 'Components'])
        expect(await crumbs('/components/btn', 'component')).toEqual(['Home', 'Features', 'Components', 'Btn'])
    })

    test('focus clavier visible de 2 px et transition de survol coupée sous prefers-reduced-motion', async ({ page }) => {
        await page.goto('/components/btn')
        await waitForHydration(page)

        const next = page.locator('[data-cy="catalog-next"]')

        await next.focus()
        await page.keyboard.press('Shift+Tab')
        await page.keyboard.press('Tab')
        await expect(next).toBeFocused()
        expect(await next.evaluate(el => getComputedStyle(el).outlineWidth)).toBe('2px')
        expect(await next.evaluate(el => getComputedStyle(el).transitionDuration)).not.toBe('0s')

        await page.emulateMedia({ reducedMotion: 'reduce' })
        // Le DS ramène les durées à 0,01 ms sous reduced-motion (`1e-05s`), jamais exactement 0.
        expect(await next.evaluate(el => parseFloat(getComputedStyle(el).transitionDuration))).toBeLessThan(0.001)
    })

    test('fiche : tags du site, bouton Source et import dans le bloc de code sombre à bouton Copier doré', async ({ page }) => {
        await page.goto('/components/btn')
        await waitForHydration(page)

        await expect(page.locator('[data-cy="component-tag-category"]')).toContainText('Form & Input')
        await expect(page.locator('[data-cy="component-tag-status"]')).toContainText(/stable/i)

        const block = page.locator('[data-cy="component-import-btn-btn"]')

        await expect(block).toContainText("import { OrigamBtn } from 'origam/components'")
        await expect(block.locator('[data-cy="component-import-btn-btn-copy"]')).toBeVisible()

        const [panel, copy] = await Promise.all([
            block.evaluate(el => getComputedStyle(el).backgroundColor),
            block.locator('[data-cy="component-import-btn-btn-copy"]').evaluate(el => getComputedStyle(el).backgroundColor)
        ])

        // Panneau sombre, bouton doré (amber-400), comme sur /installation.
        expect(panel).toBe('rgb(20, 13, 29)')
        expect(copy).not.toBe('rgba(0, 0, 0, 0)')
    })

    test('390 px : liste et fiche sans défilement horizontal, cellules empilées', async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 })

        for (const path of ['/components', '/components/btn']) {
            await page.goto(path)
            await waitForHydration(page)
            expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0)

            const nav = page.locator('[data-cy="catalog-prev-next"]')

            await nav.scrollIntoViewIfNeeded()

            const cols = await nav.evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length)

            expect(cols).toBe(1)
        }
    })
})

