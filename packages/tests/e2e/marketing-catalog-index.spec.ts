/**
 * marketing-catalog-index.spec.ts — les 8 listes du catalogue en mosaïque enso (#1680)
 *
 * Contrat, pour chacune des 8 pages (`components`, `composables`, `consts`, `directives`, `enums`,
 * `interfaces`, `types`, `utils`) :
 *  - l'en-tête commun « Vallée » : fil d'Ariane, eyebrow, UN h1 relié à son id, intro, phrase de
 *    recherche « Je cherche … » et sceau enso qui porte le total ;
 *  - AUCUN regroupement : pas de titre de groupe, une seule mosaïque de tuiles (h3) ;
 *  - les cartes sont carrées (1x1, texte seul), horizontales (2x1, planche à gauche) ou verticales (1x2, planche
 *    en haut) ; la mise en avant est une horizontale ; jamais de 2x2 (`data-tile`, `data-shape`). Le DOM est dans l'ordre
 *    visuel (ligne par ligne) : Tab suit la lecture, une tuile n'a qu'un lien (son nom) puis ses tags ;
 *  - le filtrage combine recherche, catégories et tags, se lit dans l'URL, s'annonce par `aria-live` ;
 *  - une colonne à 390 px, deux entre 601 et 1000 px, quatre au-delà ; pas de débordement ; axe sans violation.
 *
 * À lancer contre le serveur du site (`MARKETING_BASE_URL`), de préférence le build de production.
 */

import { expect, test } from '@playwright/test'
import type { Locator, Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const PAGES = [
    { route: 'components', prefix: 'components', categorised: true },
    { route: 'composables', prefix: 'composables', categorised: true },
    { route: 'consts', prefix: 'consts', categorised: true },
    { route: 'directives', prefix: 'directives', categorised: false },
    { route: 'enums', prefix: 'enums', categorised: true },
    { route: 'interfaces', prefix: 'interfaces', categorised: true },
    { route: 'types', prefix: 'types', categorised: true },
    { route: 'utils', prefix: 'utils', categorised: true }
] as const

const MODES = ['light', 'dark'] as const
const TILE_SIZES = ['1x1', '1x2', '2x1']

async function openIndex (page: Page, route: string, mode: 'light' | 'dark' = 'light', query = ''): Promise<void> {
    const baseURL = test.info().project.use.baseURL!
    await page.context().addCookies([
        { name: 'origam-theme', value: 'origam', url: baseURL },
        { name: 'origam-mode', value: mode, url: baseURL }
    ])
    await page.goto(`/${ route }${ query }`, { waitUntil: 'load' })
    await page.locator(`[data-cy^="${ route }-card-"]`).first().waitFor({ state: 'visible', timeout: 30_000 })
    // Hydratation terminee avant d'agir : un clic sur le HTML serveur est perdu (#1636).
    await hydrated(page)
}

async function hydrated (page: Page): Promise<void> {
    await page.waitForFunction(() => {
        const w = window as unknown as { useNuxtApp?: () => { isHydrating: boolean } }
        return w.useNuxtApp !== undefined && !w.useNuxtApp().isHydrating
    })
}

const tiles = (page: Page, route: string): Locator => page.locator(`article[data-cy^="${ route }-card-"]`)
const count = (page: Page, route: string): Locator => page.locator(`[data-cy="${ route }-count"]`)
const categoryButtons = (page: Page, route: string): Locator => page.locator(`[data-cy^="${ route }-category-"]:not([data-cy$="-category-all"])`)

/** Coin haut-gauche de chaque tuile, dans l'ordre du DOM. */
async function corners (page: Page, route: string): Promise<Array<{ slug: string, top: number, left: number, width: number, height: number, size: string }>> {
    return page.evaluate(prefix => [...document.querySelectorAll(`article[data-cy^="${ prefix }-card-"]`)].map(el => {
        const rect = el.getBoundingClientRect()
        return {
            slug: el.getAttribute('data-cy')!.slice(`${ prefix }-card-`.length),
            top: Math.round(rect.top + window.scrollY),
            left: Math.round(rect.left),
            width: Math.round(rect.width),
            height: Math.round(rect.height),
            size: el.getAttribute('data-tile')!
        }
    }), route)
}

for (const { route, categorised } of PAGES) {
    test.describe(`/${ route } — liste du catalogue`, () => {
        test('en-tête commun, un seul h1, phrase de recherche et sceau qui porte le total', async ({ page }) => {
            await openIndex(page, route)

            await expect(page.locator('[data-cy="enso-page-header"]')).toHaveAttribute('data-category', 'catalog')
            await expect(page.locator('[data-cy="page-header-breadcrumb"] [aria-current="page"]')).toBeVisible()
            await expect(page.locator('[data-cy="page-header-eyebrow"]')).toBeVisible()
            await expect(page.locator('[data-cy="page-header-intro"]')).not.toBeEmpty()
            await expect(page.locator('h1')).toHaveCount(1)
            await expect(page.locator(`#${ route }-title`)).toBeVisible()

            const phrase = page.locator(`[data-cy="${ route }-phrase"]`)
            await expect(phrase).toHaveAttribute('role', 'search')
            await expect(phrase).toContainText(/\S/)
            await expect(page.locator(`[data-cy="${ route }-search"] input`)).toBeVisible()

            const seal = page.locator('[data-cy="enso-seal"] strong')
            await expect(seal).toHaveText(/^\d+$/)
            expect(Number(await seal.innerText())).toBe(await tiles(page, route).count())
        })

        test('aucun regroupement : pas de titre de groupe, des tuiles (h3) avec un seul lien, le nom', async ({ page }) => {
            // Première visite d'une fiche : le serveur de dev la compile à la demande.
            test.setTimeout(120_000)
            await openIndex(page, route)

            await expect(page.locator('main h2')).toHaveCount(0)
            const all = tiles(page, route)
            expect(await all.count()).toBeGreaterThan(3)
            const first = all.first()
            await expect(first.locator('h3')).toHaveCount(1)
            await expect(first.locator('h3 a')).toHaveCount(1)
            await expect(first.locator('a')).toHaveCount(1)
            expect(await first.locator('a').getAttribute('href')).toMatch(new RegExp(`/${ route }/[a-z0-9]`))
            // La zone cliquable du lien couvre toute la tuile (pseudo-élément) : un clic au bord de la tuile navigue.
            // Défilement instantané : le site défile en douceur, et un clic posé pendant le défilement tombe à côté.
            await first.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
            const box = (await first.boundingBox())!
            await first.click({ position: { x: box.width - 6, y: box.height / 2 } })
            await expect(page).toHaveURL(new RegExp(`/${ route }/[a-z0-9]`), { timeout: 60_000 })
        })

        test('les tailles sont toutes l\'une des trois (jamais 2x2), et une tuile double est réellement plus grande', async ({ page }) => {
            await page.setViewportSize({ width: 1440, height: 900 })
            await openIndex(page, route)

            const boxes = await corners(page, route)
            for (const box of boxes) expect(TILE_SIZES).toContain(box.size)

            const unit = boxes.find(b => b.size === '1x1')
            test.skip(!unit, 'aucune tuile 1 x 1 dans cette liste')
            for (const box of boxes) {
                const [cols, rows] = box.size.split('x').map(Number)
                if (cols === 2) expect(box.width).toBeGreaterThan(unit!.width * 1.8)
                if (rows === 2) expect(box.height).toBeGreaterThan(unit!.height * 1.8)
            }
        })

        for (const width of [1440, 800]) {
            test(`${ width } px : le DOM est dans l'ordre visuel, ligne par ligne`, async ({ page }) => {
                await page.setViewportSize({ width, height: 900 })
                await openIndex(page, route)

                await expect(page.locator(`[data-cy="${ route }-grid"]`)).toHaveAttribute('data-columns', width === 1440 ? '4' : '2')
                const boxes = await corners(page, route)
                for (let i = 1; i < boxes.length; i++) {
                    const previous = boxes[i - 1]!
                    const current = boxes[i]!
                    const after = current.top > previous.top + 1 || (Math.abs(current.top - previous.top) <= 1 && current.left > previous.left)
                    expect(after, `${ previous.slug } (${ previous.top },${ previous.left }) avant ${ current.slug } (${ current.top },${ current.left })`).toBe(true)
                }
            })
        }

        test('390 px : une seule colonne, aucune tuile ne déborde', async ({ page }) => {
            await page.setViewportSize({ width: 390, height: 900 })
            await openIndex(page, route)

            await expect(page.locator(`[data-cy="${ route }-grid"]`)).toHaveAttribute('data-columns', '1')
            const boxes = await corners(page, route)
            const lefts = new Set(boxes.map(b => b.left))
            expect(lefts.size).toBe(1)
            for (const box of boxes.slice(0, 40)) expect(box.width).toBeLessThanOrEqual(390 - 2 * 16 + 1)
            const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
            expect(overflow).toBeLessThanOrEqual(0)
        })

        test('Tab suit la lecture : le nom d\'une tuile, ses tags, puis la tuile suivante', async ({ page }) => {
            await page.setViewportSize({ width: 1440, height: 900 })
            await openIndex(page, route)

            const slugs = (await corners(page, route)).map(b => b.slug)
            await tiles(page, route).first().locator('h3 a').focus()

            const visited: Array<{ index: number, isLink: boolean }> = []
            for (let step = 0; step < 24; step++) {
                const info = await page.evaluate(prefix => {
                    const el = document.activeElement as HTMLElement
                    const tile = el.closest(`article[data-cy^="${ prefix }-card-"]`)
                    return { slug: tile?.getAttribute('data-cy')?.slice(`${ prefix }-card-`.length) ?? null, isLink: el.tagName === 'A' }
                }, route)
                if (info.slug === null) break
                visited.push({ index: slugs.indexOf(info.slug), isLink: info.isLink })
                await page.keyboard.press('Tab')
            }

            expect(visited.length).toBeGreaterThan(3)
            for (let i = 1; i < visited.length; i++) {
                expect(visited[i]!.index, 'jamais en arrière').toBeGreaterThanOrEqual(visited[i - 1]!.index)
                if (visited[i]!.index !== visited[i - 1]!.index) expect(visited[i]!.isLink, 'une nouvelle tuile s\'ouvre sur son lien').toBe(true)
            }
        })

        test('recherche : filtre, annonce le compte, état vide annoncé, puis retour à la liste', async ({ page }) => {
            await openIndex(page, route)
            const total = await tiles(page, route).count()
            const search = page.locator(`[data-cy="${ route }-search"] input`)

            await expect(count(page, route)).toHaveAttribute('aria-live', 'polite')
            const name = (await tiles(page, route).first().locator('h3').innerText()).trim()
            await search.fill(name)
            await expect(page).toHaveURL(/[?&]q=/)
            const matching = await tiles(page, route).count()
            expect(matching).toBeGreaterThan(0)
            expect(matching).toBeLessThanOrEqual(total)
            await expect(count(page, route)).toContainText(String(matching))

            await search.fill('zzzzqqqq')
            const empty = page.locator(`[data-cy="${ route }-empty"]`)
            await expect(empty).toBeVisible()
            await expect(empty).toHaveAttribute('role', 'status')
            await expect(tiles(page, route)).toHaveCount(0)

            await search.fill('')
            await expect(empty).toHaveCount(0)
            await expect(tiles(page, route)).toHaveCount(total)
        })

        if (categorised) {
            test('catégories filtrantes : bouton à bascule, compte étiqueté, tag actif avec « Tout effacer », URL partageable', async ({ page }) => {
                await openIndex(page, route)
                const total = await tiles(page, route).count()
                const band = categoryButtons(page, route).first()
                await expect(band).toBeVisible()
                await expect(band).toHaveAttribute('aria-pressed', 'false')

                await band.click()
                await expect(band).toHaveAttribute('aria-pressed', 'true')
                await expect(page).toHaveURL(/[?&]categorie=/)
                const filtered = await tiles(page, route).count()
                expect(filtered).toBeGreaterThan(0)
                expect(filtered).toBeLessThan(total)
                // Le compte est étiqueté, jamais un nombre seul : « 24 composants sur 95 ».
                await expect(count(page, route)).toHaveText(new RegExp(`^${ filtered }\\s+\\p{L}.*${ total }`, 'u'))

                const active = page.locator(`[data-cy^="${ route }-active-"]`)
                await expect(active).toHaveCount(1)
                await expect(page.locator(`[data-cy="${ route }-clear"]`)).toBeVisible()

                // L'état est dans l'URL : la même adresse, ouverte à froid, rend le même résultat.
                const url = page.url()
                await page.goto(url, { waitUntil: 'load' })
                await hydrated(page)
                await expect(tiles(page, route)).toHaveCount(filtered)
                await expect(categoryButtons(page, route).first()).toHaveAttribute('aria-pressed', 'true')

                await page.locator(`[data-cy="${ route }-clear"]`).click()
                await expect(tiles(page, route)).toHaveCount(total)
                await expect(page).not.toHaveURL(/categorie=/)
            })
        }

        test('un tag de tuile filtre, se retire par sa croix, et se combine avec la recherche', async ({ page }) => {
            await openIndex(page, route)
            const total = await tiles(page, route).count()
            const firstTile = tiles(page, route).first()
            const tag = firstTile.locator('ul[aria-label] button').first()
            test.skip(await tag.count() === 0, 'aucun tag sur la première tuile')

            const label = (await tag.innerText()).trim()
            await tag.click()
            await expect(tag).toHaveAttribute('aria-pressed', 'true')
            await expect(page).toHaveURL(/[?&](categorie|tag)=/)
            const filtered = await tiles(page, route).count()
            expect(filtered).toBeLessThanOrEqual(total)
            const active = page.locator(`[data-cy^="${ route }-active-"]`)
            await expect(active).toHaveCount(1)
            await expect(active).toContainText(label)

            await page.locator(`[data-cy="${ route }-search"] input`).fill('zzzzqqqq')
            await expect(tiles(page, route)).toHaveCount(0)
            await page.locator(`[data-cy="${ route }-search"] input`).fill('')

            await active.click()
            await expect(active).toHaveCount(0)
            await expect(tiles(page, route)).toHaveCount(total)
        })

        for (const mode of MODES) {
            for (const width of [1440, 800, 390]) {
                test(`${ mode } ${ width } px : pas de débordement horizontal`, async ({ page }) => {
                    await page.setViewportSize({ width, height: 900 })
                    await openIndex(page, route, mode)
                    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
                    expect(overflow).toBeLessThanOrEqual(0)
                })
            }
        }
    })
}

test.describe('combinaison de filtres (composants)', () => {
    test('catégorie ET tag ET recherche se cumulent : chaque tuile restante les porte tous', async ({ page }) => {
        await openIndex(page, 'components', 'light', '?categorie=Form%20%26%20Input&tag=keyboard')

        const all = tiles(page, 'components')
        const filtered = await all.count()
        expect(filtered).toBeGreaterThan(0)
        expect(filtered).toBeLessThan(24)
        for (let i = 0; i < filtered; i++) {
            await expect(all.nth(i).locator('ul[aria-label] button', { hasText: /clavier|keyboard/i })).toHaveCount(1)
        }
        await expect(page.locator('[data-cy^="components-active-"]')).toHaveCount(2)

        await page.locator('[data-cy="components-search"] input').fill('field')
        // La recherche s'applique après l'URL : attendre le recul du compte au lieu de le lire au vol.
        await expect.poll(() => all.count()).toBeLessThan(filtered)
        const narrowed = await all.count()
        for (let i = 0; i < narrowed; i++) await expect(all.nth(i)).toContainText(/field/i)
    })
})

test.describe('cartes v4 (composants)', () => {
    test('trois formats : le carré n\'a pas d\'image, l\'horizontal et le vertical posent l\'aquarelle sur une planche, aucun aperçu de composant', async ({ page }) => {
        await page.setViewportSize({ width: 1440, height: 900 })
        await openIndex(page, 'components')

        const report = await page.evaluate(() => {
            const cards = [...document.querySelectorAll<HTMLElement>('article[data-cy^="components-card-"]')]
            const shape = (el: HTMLElement) => el.dataset.shape
            const plateIcon = (el: HTMLElement) => el.querySelector<HTMLElement>('.catalog-tile__plate i')
            const broken = (el: HTMLElement) => {
                const icon = plateIcon(el)
                const box = icon?.getBoundingClientRect()
                return !icon || !box || box.width < 40 || getComputedStyle(icon).backgroundImage === 'none'
            }

            return {
                total: cards.length,
                shapes: [...new Set(cards.map(shape))].sort(),
                squaresWithPlate: cards.filter(el => shape(el) === 'square' && el.querySelector('.catalog-tile__plate')).length,
                platesWithoutArt: cards.filter(el => shape(el) !== 'square' && broken(el)).map(el => el.dataset.cy),
                previews: document.querySelectorAll('[class*="catalog-preview"]').length,
                // Le format est tiré : une horizontale peut n'avoir aucune famille, une verticale aucune variante. Sa ligne, si elle existe, dit la bonne chose.
                horizontalOk: cards.filter(el => shape(el) === 'horizontal').every(el => { const line = el.querySelector('.catalog-tile__line')?.textContent; return !line || /sub-component/.test(line) }),
                verticalOk: cards.filter(el => shape(el) === 'vertical').every(el => { const line = el.querySelector('.catalog-tile__line')?.textContent; return !line || /variant/.test(line) }),
                highlightNotHorizontal: cards.filter(el => el.dataset.highlight !== undefined && shape(el) !== 'horizontal').length,
                highlights: cards.filter(el => el.dataset.highlight !== undefined).length
            }
        })

        expect(report.shapes).toEqual(['horizontal', 'square', 'vertical'])
        expect(report.squaresWithPlate, 'un carré est du texte seul').toBe(0)
        expect(report.platesWithoutArt, 'planche sans aquarelle visible').toEqual([])
        expect(report.previews, 'les aperçus de composants restent sur les fiches').toBe(0)
        expect(report.horizontalOk, 'l\'horizontal porte la famille').toBe(true)
        expect(report.verticalOk, 'le vertical porte les variantes').toBe(true)
        expect(report.highlightNotHorizontal, 'la mise en avant est une variante de l\'horizontale').toBe(0)
        expect(report.highlights).toBeGreaterThan(0)
    })

    test('les cartes mises en avant sont espacées d\'au moins 3 rangées, pastel et branche de cerisier posés', async ({ page }) => {
        await page.setViewportSize({ width: 1440, height: 900 })
        await openIndex(page, 'components')

        const boxes = await corners(page, 'components')
        const unit = boxes.find(b => b.size === '1x1')!
        const pitch = unit.height + 16
        const highlighted = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('article[data-highlight]')].map(el => ({
            slug: el.dataset.cy!,
            top: Math.round(el.getBoundingClientRect().top + window.scrollY),
            background: getComputedStyle(el).backgroundColor,
            branch: getComputedStyle(el, '::before').backgroundImage
        })))

        expect(highlighted.length).toBeGreaterThan(1)
        for (let i = 1; i < highlighted.length; i++) {
            expect(highlighted[i]!.top - highlighted[i - 1]!.top, `${ highlighted[i - 1]!.slug } puis ${ highlighted[i]!.slug }`).toBeGreaterThanOrEqual(3 * pitch - 2)
        }
        for (const card of highlighted) {
            expect(card.background, card.slug).not.toBe('rgba(0, 0, 0, 0)')
            expect(card.branch, `${ card.slug } : branche de cerisier`).toContain('sakura-corner')
        }
    })

    test('390 px : chaque format garde sa planche (colonne de 118 px à gauche, rangée de 150 px en haut)', async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 900 })
        await openIndex(page, 'components')

        const widths = await page.evaluate(() => ({
            horizontal: Math.round(document.querySelector('article[data-shape="horizontal"] .catalog-tile__plate')!.getBoundingClientRect().width),
            vertical: Math.round(document.querySelector('article[data-shape="vertical"] .catalog-tile__plate')!.getBoundingClientRect().height)
        }))

        // La colonne et la rangée mesurent 118 et 150 px ; la planche y perd sa marge de 10 px.
        expect(widths.horizontal).toBe(118 - 10)
        expect(widths.vertical).toBe(150 - 10)
    })
})

test.describe('formats tirés au hasard', () => {
    const shapesOf = (page: Page, route: string) => page.evaluate(prefix => [...document.querySelectorAll<HTMLElement>(`article[data-cy^="${ prefix }-card-"]`)]
        .map(el => `${ el.dataset.cy!.slice(prefix.length + 6) }:${ el.dataset.shape }${ el.dataset.highlight !== undefined ? '*' : '' }`), route)

    for (const route of ['components', 'types']) {
        test(`/${ route } : le serveur et l'hydratation rendent les mêmes formats, sans « Hydration mismatch »`, async ({ page }) => {
            await page.setViewportSize({ width: 1440, height: 900 })
            const messages: string[] = []
            page.on('console', message => messages.push(message.text()))

            const response = await page.goto(`/${ route }`, { waitUntil: 'load' })
            const html = await response!.text()
            await page.locator(`[data-cy^="${ route }-card-"]`).first().waitFor({ state: 'visible', timeout: 30_000 })
            await hydrated(page)

            const server = [...html.matchAll(new RegExp(`data-cy="${ route }-card-([^"]+)"[^>]*?data-shape="(\\w+)"([^>]*)>`, 'g'))]
                .map(match => `${ match[1] }:${ match[2] }${ match[3]!.includes('data-highlight') ? '*' : '' }`)
            const client = await shapesOf(page, route)

            expect(server.length).toBeGreaterThan(3)
            expect(client).toEqual(server)
            expect(messages.filter(text => /hydrat/i.test(text)), 'avertissements d\'hydratation').toEqual([])
        })
    }

    test('deux chargements donnent deux mosaïques différentes', async ({ page }) => {
        await openIndex(page, 'components')
        const first = await shapesOf(page, 'components')
        await page.reload({ waitUntil: 'load' })
        await page.locator('[data-cy^="components-card-"]').first().waitFor({ state: 'visible', timeout: 30_000 })
        await hydrated(page)

        expect(await shapesOf(page, 'components')).not.toEqual(first)
    })

    test('filtrer ne re-tire rien : une carte garde son format', async ({ page }) => {
        await openIndex(page, 'components')
        const before = new Map((await shapesOf(page, 'components')).map(entry => [entry.split(':')[0]!, entry]))
        const total = before.size

        await page.locator('[data-cy="components-search"] input').fill('field')
        await expect.poll(() => tiles(page, 'components').count()).toBeLessThan(total)

        const after = await shapesOf(page, 'components')
        expect(after.length).toBeGreaterThan(0)
        for (const entry of after) expect(entry, 'même format qu\'avant le filtre').toBe(before.get(entry.split(':')[0]!))
    })

    test('une carte sans aquarelle reste carrée, quel que soit le tirage', async ({ page }) => {
        await openIndex(page, 'components')

        const wrong = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('article[data-cy^="components-card-"]')]
            .filter(el => el.dataset.shape !== 'square' && !el.querySelector('.catalog-tile__plate i[class*="og-c-"]'))
            .map(el => el.dataset.cy))

        expect(wrong).toEqual([])
    })
})

test.describe('cartes v4 (listes API)', () => {
    for (const route of ['types', 'enums', 'interfaces']) {
        test(`/${ route } : carré par défaut, horizontal dès 3 composants distincts, ni vertical ni mise en avant`, async ({ page }) => {
            await page.setViewportSize({ width: 1440, height: 900 })
            await openIndex(page, route)

            const report = await page.evaluate(prefix => {
                const cards = [...document.querySelectorAll<HTMLElement>(`article[data-cy^="${ prefix }-card-"]`)]

                return {
                    shapes: [...new Set(cards.map(el => el.dataset.shape))].sort(),
                    highlights: cards.filter(el => el.dataset.highlight !== undefined).length,
                    horizontalUsers: cards.filter(el => el.dataset.shape === 'horizontal').map(el => Number(/used by (\d+)/.exec(el.querySelector('.catalog-tile__line')?.textContent ?? '')?.[1] ?? 0)),
                    squaresWithPlate: cards.filter(el => el.dataset.shape === 'square' && el.querySelector('.catalog-tile__plate')).length
                }
            }, route)

            expect(report.shapes).not.toContain('vertical')
            expect(report.highlights).toBe(0)
            expect(report.squaresWithPlate).toBe(0)
            for (const users of report.horizontalUsers) expect(users).toBeGreaterThanOrEqual(3)
        })
    }
})

test.describe('« lié à [composant] »', () => {
    for (const route of ['types', 'enums', 'interfaces', 'consts']) {
        test(`/${ route } : le filtre se lit dans l'URL, s'affiche en tag actif, se retire, et ne garde que les entrées liées`, async ({ page }) => {
            await openIndex(page, route)
            const total = await tiles(page, route).count()
            const uses = page.locator(`[data-cy="${ route }-uses"]`)
            await expect(uses).toBeVisible()

            // Un composant réellement lié à une entrée de la liste : le 1er nom de la ligne « utilisé par » d'une carte horizontale.
            const slug = await page.evaluate(prefix => {
                const line = document.querySelector(`article[data-cy^="${ prefix }-card-"][data-shape="horizontal"] .catalog-tile__line`)
                return line?.textContent?.split(' · ')[1]?.split(', ')[0]?.trim() ?? null
            }, route)
            test.skip(slug === null, 'aucune tuile large avec ses composants dans cette liste')

            await uses.click()
            const option = page.locator('[role="option"]', { hasText: new RegExp(`^${ slug }$`) }).first()
            await option.click()

            await expect(page).toHaveURL(/[?&]lie=/)
            const linked = await tiles(page, route).count()
            expect(linked).toBeGreaterThan(0)
            expect(linked).toBeLessThan(total)
            const active = page.locator(`[data-cy="${ route }-active-${ new URL(page.url()).searchParams.get('lie') }"]`)
            await expect(active).toHaveCount(1)
            await expect(count(page, route)).toHaveText(new RegExp(`^${ linked }\\s+\\p{L}`, 'u'))

            // Partageable : la même adresse, ouverte à froid, rend le même résultat.
            await page.goto(page.url(), { waitUntil: 'load' })
            await hydrated(page)
            await expect(tiles(page, route)).toHaveCount(linked)

            await page.locator(`[data-cy="${ route }-active-${ new URL(page.url()).searchParams.get('lie') }"]`).click()
            await expect(tiles(page, route)).toHaveCount(total)
            await expect(page).not.toHaveURL(/lie=/)
        })
    }

    test('/components et /utils n\'ont pas cette fin de phrase : aucun `used_by`', async ({ page }) => {
        for (const route of ['components', 'utils']) {
            await openIndex(page, route)
            await expect(page.locator(`[data-cy="${ route }-uses"]`)).toHaveCount(0)
        }
    })
})

test.describe('axe', () => {
    for (const { route } of PAGES) {
        for (const mode of MODES) {
            test(`/${ route } ${ mode } : 0 violation WCAG 2 A/AA`, async ({ page }) => {
                // /interfaces rend 1010 tuiles : axe y est lent quand la machine est chargée.
                test.slow()
                await openIndex(page, route, mode)
                const results = await new AxeBuilder({ page })
                    .include(`[data-cy="page-${ route }"]`)
                    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
                    .analyze()
                expect(results.violations.map(v => `${ v.id } (${ v.impact }) x${ v.nodes.length }`)).toEqual([])
            })
        }
    }
})
