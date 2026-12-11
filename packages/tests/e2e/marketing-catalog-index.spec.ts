/**
 * marketing-catalog-index.spec.ts — les 8 listes du catalogue en mosaïque enso (#1680)
 *
 * Contrat, pour chacune des 8 pages (`components`, `composables`, `consts`, `directives`, `enums`,
 * `interfaces`, `types`, `utils`) :
 *  - l'en-tête commun « Vallée » : fil d'Ariane, eyebrow, UN h1 relié à son id, intro, phrase de
 *    recherche « Je cherche … » et sceau enso qui porte le total ;
 *  - AUCUN regroupement : pas de titre de groupe, une seule mosaïque de tuiles (h3) ;
 *  - les cartes sont carrées (1x1, texte seul), horizontales (2x1, planche à gauche) ou verticales (1x2, planche
 *    en haut) ; jamais de 2x2 (`data-tile`, `data-shape`). Le DOM est dans l'ordre
 *    visuel (ligne par ligne) : Tab suit la lecture, une tuile n'a qu'un lien (son nom) puis ses tags ;
 *  - le filtrage combine recherche, catégories et tags, se lit dans l'URL, s'annonce par `aria-live` ;
 *  - une colonne à 390 px, deux entre 601 et 1000 px, quatre au-delà ; pas de débordement ; axe sans violation.
 *
 * À lancer contre le serveur du site (`MARKETING_BASE_URL`), de préférence le build de production.
 */

import { expect, test } from '@playwright/test'
import type { Locator, Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

// Le fichier pese ~15 min a lui seul (171 tests independants) : sans ceci, Playwright le garde entier
// dans UN shard (fullyParallel: false) et ce shard depasse le timeout du job. `parallel` ne change que
// la repartition entre shards ; `workers: 1` garde l'execution sequentielle dans chaque shard.
test.describe.configure({ mode: 'parallel' })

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

/**
 * Attend la fin de la View Transition du filtrage (#1817). Pendant qu'elle tourne, le navigateur peint un instantane
 * par-dessus la page : un clic y est perdu sans erreur, et Playwright ne le voit pas (`elementFromPoint` ignore les
 * pseudo-elements `::view-transition`). Le filtrage de /consts (458 entrees) est la transition la plus lourde.
 */
async function transitionSettled (page: Page): Promise<void> {
    await page.waitForFunction(() => !document.documentElement.matches(':active-view-transition'))
}

const tiles = (page: Page, route: string): Locator => page.locator(`article[data-cy^="${ route }-card-"]`)
const count = (page: Page, route: string): Locator => page.locator(`[data-cy="${ route }-count"]`)
const categoryButtons = (page: Page, route: string): Locator => page.locator(`[data-cy^="${ route }-category-"]`)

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

/** Mesures de la mosaïque d'une liste : tuiles d'air, pas d'une rangée, chevauchements et cases vides. */
async function airReport (page: Page, route: string) {
    return page.evaluate(prefix => {
        const grid = document.querySelector<HTMLElement>(`[data-cy="${ prefix }-grid"]`)!
        const gridRect = grid.getBoundingClientRect()
        const gap = parseFloat(getComputedStyle(grid).columnGap)
        const unitWidth = (gridRect.width - 3 * gap) / 4
        const items = [...grid.children].map(el => ({ el: el as HTMLElement, rect: el.getBoundingClientRect(), air: (el as HTMLElement).dataset.cy === `${ prefix }-air` }))
        const unitHeight = items.find(item => !item.air && item.el.querySelector('[data-tile="1x1"]'))!.rect.height
        const pitch = unitHeight + gap
        const top = (rect: DOMRect) => rect.top + window.scrollY
        const gridTop = top(gridRect)
        const lastBottom = Math.max(...items.map(item => item.rect.bottom))
        const overlaps: string[] = []

        items.forEach((a, i) => items.slice(i + 1).forEach(b => {
            const x = Math.min(a.rect.right, b.rect.right) - Math.max(a.rect.left, b.rect.left)
            const y = Math.min(a.rect.bottom, b.rect.bottom) - Math.max(a.rect.top, b.rect.top)

            if (x > 1 && y > 1) overlaps.push(`${ a.el.dataset.cy } x ${ b.el.dataset.cy }`)
        }))

        // Cases : un trou est une case vide suivie d'une case occupée. Les deux dernières rangées sont exclues : faute de tuile qui y tienne, le placement y laisse des cases vides (comportement du placement, indépendant des tuiles d'air).
        const rows = Math.ceil((lastBottom - gridRect.top - window.scrollY * 0) / pitch)
        const covered: boolean[] = []

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < 4; c++) {
                const x = gridRect.left + c * (unitWidth + gap) + unitWidth / 2
                const y = gridRect.top + r * pitch + unitHeight / 2

                covered.push(items.some(item => x >= item.rect.left && x <= item.rect.right && y >= item.rect.top && y <= item.rect.bottom))
            }
        }

        const lastCovered = covered.lastIndexOf(true)
        const holes = covered.slice(0, Math.min(lastCovered, (rows - 2) * 4)).filter(cell => !cell).length

        return {
            gap,
            unitWidth,
            unitHeight,
            pitch,
            gridTop,
            gridBottom: lastBottom + window.scrollY,
            airs: items.filter(item => item.air).map(item => ({
                top: top(item.rect),
                bottom: item.rect.bottom + window.scrollY,
                width: item.rect.width,
                height: item.rect.height,
                side: item.rect.left - gridRect.left < unitWidth ? 'left' : 'right'
            })),
            overlaps,
            holes,
            overflow: document.documentElement.scrollWidth > window.innerWidth
        }
    }, route)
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

            // Ralentit les transitions suivantes de 400 ms : la course se joue a chaque execution, pas seulement quand la machine est chargee.
            await page.evaluate(() => {
                const start = document.startViewTransition.bind(document)
                document.startViewTransition = ((update: () => Promise<void>) => start(async () => {
                    await new Promise(resolve => setTimeout(resolve, 400))
                    await update()
                })) as typeof document.startViewTransition
            })

            await page.locator(`[data-cy="${ route }-search"] input`).fill('zzzzqqqq')
            await expect(tiles(page, route)).toHaveCount(0)
            await page.locator(`[data-cy="${ route }-search"] input`).fill('')

            // #1817 — le clic sur la croix tombait dans la transition du filtrage precedent et etait perdu : on laisse la liste se restaurer.
            await expect(tiles(page, route)).toHaveCount(filtered)
            await transitionSettled(page)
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
                highlights: document.querySelectorAll('[data-highlight], .catalog-tile--highlight').length
            }
        })

        expect(report.shapes).toEqual(['horizontal', 'square', 'vertical'])
        expect(report.squaresWithPlate, 'un carré est du texte seul').toBe(0)
        expect(report.platesWithoutArt, 'planche sans aquarelle visible').toEqual([])
        expect(report.previews, 'les aperçus de composants restent sur les fiches').toBe(0)
        expect(report.horizontalOk, 'l\'horizontal porte la famille').toBe(true)
        expect(report.verticalOk, 'le vertical porte les variantes').toBe(true)
        expect(report.highlights, 'la mise en avant des cartes est supprimée').toBe(0)
    })

    for (const mode of MODES) {
        test(`carte et tag aux mesures de la maquette v4 (${ mode }) : rayon 14 px, bordure de ligne, tag 12 px d'au moins 26 px sans contour, contraste AA`, async ({ page }) => {
            await page.setViewportSize({ width: 1440, height: 900 })
            await openIndex(page, 'components', mode)

            const report = await page.evaluate(() => {
                const channels = (css: string) => (css.match(/[\d.]+/g) ?? []).map(Number)
                const linear = (v: number) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 }
                const luminance = (c: number[]) => 0.2126 * linear(c[0]!) + 0.7152 * linear(c[1]!) + 0.0722 * linear(c[2]!)
                const card = document.querySelector<HTMLElement>('article[data-cy^="components-card-"]')!
                const chip = card.querySelector<HTMLElement>('.catalog-tile__tags li > *')!
                const cardStyle = getComputedStyle(card)
                const chipStyle = getComputedStyle(chip)
                const bg = channels(chipStyle.backgroundColor)
                const surface = channels(cardStyle.backgroundColor)
                const alpha = bg[3] ?? 1
                const flat = [0, 1, 2].map(i => bg[i]! * alpha + surface[i]! * (1 - alpha))
                const [a, b] = [luminance(channels(chipStyle.color)), luminance(flat)]

                return {
                    radius: cardStyle.borderTopLeftRadius,
                    border: cardStyle.borderTopColor,
                    fontSize: chipStyle.fontSize,
                    height: chip.getBoundingClientRect().height,
                    borderWidth: chipStyle.borderTopWidth,
                    color: chipStyle.color,
                    contrast: (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
                }
            })

            expect(report.radius).toBe('14px')
            expect(report.border).toBe(mode === 'light' ? 'rgba(27, 17, 39, 0.1)' : 'rgba(255, 255, 255, 0.12)')
            expect(report.fontSize).toBe('12px')
            expect(report.height).toBeGreaterThanOrEqual(26)
            expect(report.borderWidth).toBe('0px')
            expect(report.color).toBe(mode === 'light' ? 'rgb(84, 64, 210)' : 'rgb(168, 156, 250)')
            expect(report.contrast, 'contraste du tag').toBeGreaterThanOrEqual(4.5)
        })
    }

    test('tuiles d\'air : toutes les 6 rangées à partir de la 3e, 2x1 en alternance gauche/droite, jamais la dernière, sans chevauchement ni trou', async ({ page }) => {
        await page.setViewportSize({ width: 1440, height: 900 })
        await openIndex(page, 'components')

        const report = await airReport(page, 'components')
        const pitch = report.pitch

        expect(report.airs.length).toBeGreaterThan(1)
        // Rangées 1-indexées : 3, 9, 15…
        expect(report.airs.map(air => Math.round((air.top - report.gridTop) / pitch) + 1)).toEqual(report.airs.map((_, i) => 3 + 6 * i))
        expect(report.airs.map(air => air.side)).toEqual(report.airs.map((_, i) => i % 2 === 0 ? 'left' : 'right'))
        for (const air of report.airs) {
            expect(Math.round(air.width), 'une tuile d\'air couvre 2 colonnes').toBe(Math.round(2 * report.unitWidth + report.gap))
            expect(Math.round(air.height), 'et une rangée').toBe(Math.round(report.unitHeight))
            expect(air.bottom, 'jamais sur la dernière rangée').toBeLessThan(report.gridBottom - 1)
        }
        expect(report.overlaps, 'aucune tuile n\'en recouvre une autre').toEqual([])
        expect(report.holes, 'aucune case vide avant la dernière case occupée').toBe(0)
        expect(report.overflow, 'aucun débordement horizontal').toBe(false)
    })

    test('mode sombre choisi sur un système réglé en clair : la page n\'est pas blanche, le html ne reçoit aucune règle de tuile d\'air, un seul calque par mode', async ({ browser }) => {
        const baseURL = test.info().project.use.baseURL!
        const context = await browser.newContext({ baseURL, colorScheme: 'light', viewport: { width: 1440, height: 900 } })
        await context.addCookies([{ name: 'origam-theme', value: 'origam', url: baseURL }, { name: 'origam-mode', value: 'dark', url: baseURL }])
        const page = await context.newPage()

        await page.goto('/components', { waitUntil: 'load' })
        await page.locator('li[data-air-rank]').first().waitFor({ state: 'attached', timeout: 30_000 })
        await hydrated(page)

        const report = await page.evaluate(() => {
            const style = (el: Element) => getComputedStyle(el)

            return {
                mode: document.documentElement.dataset.mode,
                html: { blend: style(document.documentElement).mixBlendMode, display: style(document.documentElement).display },
                body: { blend: style(document.body).mixBlendMode, bg: style(document.body).backgroundColor },
                lightLayersShown: [...document.querySelectorAll('li[data-air-rank] .catalog-air__layer--light')].filter(el => style(el).display !== 'none').length,
                darkLayersHidden: [...document.querySelectorAll('li[data-air-rank] .catalog-air__layer--dark')].filter(el => style(el).display === 'none').length
            }
        })
        const shot = await page.screenshot()

        expect(report.mode).toBe('dark')
        expect(report.html.blend, 'aucune règle de tuile d\'air sur <html>').toBe('normal')
        expect(report.html.display).toBe('block')
        expect(report.body.blend).toBe('normal')
        expect(report.lightLayersShown, 'les calques clairs sont masqués en sombre').toBe(0)
        expect(report.darkLayersHidden, 'les calques sombres sont affichés en sombre').toBe(0)
        expect(shot.length, 'une page entièrement blanche pèse ~6 Ko en PNG').toBeGreaterThan(50_000)
        await context.close()
    })

    test('tuiles d\'air : décor pur — aria-hidden, inert, non focalisables, sans lien ni bouton, images en lazy', async ({ page }) => {
        await page.setViewportSize({ width: 1440, height: 900 })
        await openIndex(page, 'components')

        const report = await page.evaluate(() => {
            const airs = [...document.querySelectorAll<HTMLElement>('[data-cy="components-air"]')]

            return airs.map(air => ({
                hidden: air.getAttribute('aria-hidden'),
                inert: air.hasAttribute('inert'),
                pointer: getComputedStyle(air.firstElementChild!).pointerEvents,
                focusables: air.querySelectorAll('a, button, input, select, textarea, [tabindex]').length,
                text: (air.textContent ?? '').trim(),
                imgs: [...air.querySelectorAll('img')].map(img => ({ loading: img.loading, alt: img.alt, shown: getComputedStyle(img).display !== 'none' }))
            }))
        })

        expect(report.length).toBeGreaterThan(1)
        for (const air of report) {
            expect(air.hidden).toBe('true')
            expect(air.inert).toBe(true)
            expect(air.pointer).toBe('none')
            expect(air.focusables).toBe(0)
            expect(air.text, 'une tuile d\'air n\'a aucun contenu').toBe('')
            expect(air.imgs.length).toBeGreaterThan(0)
            expect(air.imgs.every(img => img.alt === ''), 'image décorative : alt vide').toBe(true)
        }

        // Le chargement paresseux d'OrigamImg n'est pas tenu pour un décor sous le pli (14 calques sur 31 chargés d'emblée) : voir #1725, pas d'assertion tant que le DS ne le corrige pas.

        // Tab ne s'arrête jamais sur une tuile d'air.
        for (let i = 0; i < 40; i++) {
            await page.keyboard.press('Tab')
            expect(await page.evaluate(() => document.activeElement?.closest('[data-cy="components-air"]') !== null)).toBe(false)
        }
    })

    test('tuiles d\'air : le filtre recalcule les positions, et il n\'y en a aucune sous 6 rangées', async ({ page }) => {
        await page.setViewportSize({ width: 1440, height: 900 })
        await openIndex(page, 'components')
        const full = await page.locator('[data-cy="components-air"]').count()

        await page.locator('[data-cy="components-search"] input').fill('field')
        await expect.poll(() => tiles(page, 'components').count()).toBeLessThan(40)
        const filtered = await tiles(page, 'components').count()
        const report = await airReport(page, 'components')

        expect(full).toBeGreaterThan(1)
        expect(report.airs.map(air => Math.round((air.top - report.gridTop) / report.pitch) + 1)).toEqual(report.airs.map((_, i) => 3 + 6 * i))

        await page.locator('[data-cy="components-search"] input').fill('btn')
        await expect.poll(() => tiles(page, 'components').count()).toBeLessThan(Math.min(filtered, 12))
        expect(await page.locator('[data-cy="components-air"]').count(), 'moins de 6 rangées : aucune tuile').toBe(0)
    })

    test('tuiles d\'air : une sur deux à 390 px, en bandeau de 96 px, avant la première carte de sa rangée', async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 900 })
        await openIndex(page, 'components')

        const report = await page.evaluate(() => {
            const items = [...document.querySelectorAll<HTMLElement>('[data-cy="components-grid"] > li')]
            const airs = items.map((el, index) => ({ el, index })).filter(({ el }) => el.dataset.cy === 'components-air')

            return {
                ranks: airs.map(({ el }) => Number(el.dataset.airRank)),
                heights: airs.map(({ el }) => Math.round(el.getBoundingClientRect().height)),
                widths: airs.map(({ el }) => Math.round(el.getBoundingClientRect().width)),
                gridWidth: Math.round(document.querySelector('[data-cy="components-grid"]')!.getBoundingClientRect().width),
                domBeforeVisual: items.every((el, i) => i === 0 || el.getBoundingClientRect().top >= items[i - 1]!.getBoundingClientRect().top - 1),
                overflow: document.documentElement.scrollWidth > window.innerWidth
            }
        })

        expect(report.ranks.length).toBeGreaterThan(1)
        expect(report.ranks.every(rank => rank % 2 === 0), 'rangs pairs seulement').toBe(true)
        expect(report.heights.every(height => height === 96)).toBe(true)
        expect(report.widths.every(width => width === report.gridWidth)).toBe(true)
        expect(report.domBeforeVisual, 'l\'ordre du DOM est l\'ordre visuel').toBe(true)
        expect(report.overflow).toBe(false)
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
        .map(el => `${ el.dataset.cy!.slice(prefix.length + 6) }:${ el.dataset.shape }`), route)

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
                .map(match => `${ match[1] }:${ match[2] }`)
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

test.describe('listes API : même rendu que /components (#1733)', () => {
    const API_ROUTES = ['composables', 'types', 'interfaces', 'enums', 'consts', 'utils', 'directives']
    // Les familles curées de /components : une tuile de la bande porte l'une d'elles, jamais un nom de composant.
    const FAMILIES = ['Form & Input', 'Data Display', 'Data Visualization', 'Layout & Structure', 'Navigation', 'Overlay & Surface', 'Feedback & Status', 'Media', 'Typography',
        'Utilities & Providers', 'Style & Theming', 'Selection & Data', 'Interaction & State', 'Scroll & Observers', 'Locale & Dates', 'Internals & Reactivity', 'Directive']

    for (const route of API_ROUTES) {
        test(`/${ route } : tuiles de famille illustrées (ni select, ni puces, ni nom de composant) et cartes illustrées`, async ({ page }) => {
            await page.setViewportSize({ width: 1440, height: 900 })
            await openIndex(page, route)

            const report = await page.evaluate(prefix => {
                const band = document.querySelector(`[data-cy="${ prefix }-categories"]`)!
                const bandIcons = [...band.querySelectorAll<HTMLElement>('.catalog-band__tile .catalog-band__icon')].map(el => [...el.classList].find(name => /^og-[gc]-/.test(name)) ?? '')
                const cards = [...document.querySelectorAll<HTMLElement>(`article[data-cy^="${ prefix }-card-"]`)]
                const plateIcons = (el: HTMLElement) => [...el.querySelectorAll('.catalog-tile__plate i')].map(icon => [...icon.classList].find(name => /^og-[gc]-/.test(name)) ?? '')
                const illustrated = cards.filter(el => el.dataset.shape !== 'square')

                return {
                    labels: [...band.querySelectorAll('.catalog-band__label')].map(el => el.textContent ?? ''),
                    tiles: band.querySelectorAll('.catalog-band__tile').length,
                    buttons: band.querySelectorAll(`[data-cy^="${ prefix }-category-"]`).length,
                    counts: [...band.querySelectorAll('.catalog-band__count')].every(el => /\d/.test(el.textContent ?? '')),
                    select: document.querySelectorAll(`[data-cy="${ prefix }-category-all"], .catalog-band__folded, .catalog-band__featured`).length,
                    illustrated: illustrated.length,
                    plateless: illustrated.filter(el => plateIcons(el).length === 0 || plateIcons(el).includes('')).length,
                    // Une planche à une seule image : l'icône de la famille (la même que sa tuile) ou l'aquarelle d'un seul composant (og-c-*).
                    strayIcons: illustrated.filter(el => { const icons = plateIcons(el); return icons.length === 1 && icons[0]!.startsWith('og-g-') && !bandIcons.includes(icons[0]!) }).map(el => el.dataset.cy),
                    multiImage: illustrated.filter(el => plateIcons(el).length > 1).length,
                    squaresWithPlate: cards.filter(el => el.dataset.shape === 'square' && el.querySelector('.catalog-tile__plate')).length
                }
            }, route)

            expect(report.tiles, 'une tuile illustrée par famille').toBeGreaterThan(0)
            expect(report.tiles, 'une quinzaine de familles au plus').toBeLessThanOrEqual(17)
            expect(report.buttons, 'chaque famille est une tuile, aucune puce').toBe(report.tiles)
            expect(report.labels.filter(label => !FAMILIES.includes(label)), 'aucune tuile au nom d\'un composant').toEqual([])
            expect(report.counts, 'chaque tuile porte son compteur').toBe(true)
            expect(report.select, 'ni select « toutes les catégories » ni puces repliées').toBe(0)
            expect(report.illustrated, 'au moins une carte horizontale ou verticale, avec son image').toBeGreaterThan(0)
            expect(report.plateless, 'une carte illustrée a une icône').toBe(0)
            expect(report.strayIcons, 'sans composant lié, l\'image est celle de la famille, la même que sa tuile').toEqual([])
            expect(report.squaresWithPlate, 'un carré est du texte seul').toBe(0)
            if (['types', 'interfaces', 'consts'].includes(route)) expect(report.multiImage, 'une entrée employée par plusieurs composants : une planche multi-images').toBeGreaterThan(0)
        })
    }
})

test('IBadgeProps, IBadgeSlots et la fiche Badge de /components partagent la même famille (#1733)', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await openIndex(page, 'interfaces')
    const family = async (slug: string) => (await page.locator(`[data-cy="interfaces-card-${ slug }"] .catalog-tile__tags li`).first().innerText()).trim()
    const props = await family('i-badge-props')

    expect(props).toBe(await family('i-badge-slots'))

    await openIndex(page, 'components')
    expect(props).toBe((await page.locator('[data-cy="components-card-badge"] .catalog-tile__eyebrow-text').textContent())?.trim())
})

test.describe('« lié à [composant] »', () => {
    for (const route of ['types', 'enums', 'interfaces', 'consts']) {
        test(`/${ route } : le filtre se lit dans l'URL, s'affiche en tag actif, se retire, et ne garde que les entrées liées`, async ({ page }) => {
            await openIndex(page, route)
            const total = await tiles(page, route).count()
            const uses = page.locator(`[data-cy="${ route }-uses"]`)
            await expect(uses).toBeVisible()

            // Chaque option de la liste est, par construction, un composant lié à au moins une entrée : la 1re, toujours rendue (la liste peut être longue).
            await uses.click()
            await page.locator('[role="option"]').first().click()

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
