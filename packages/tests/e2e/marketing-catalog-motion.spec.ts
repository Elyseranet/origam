/**
 * marketing-catalog-motion.spec.ts — survol des cartes et transitions du catalogue (#1730)
 *
 * Contrat :
 *  - survol : aucun voile (le `__overlay` du lien étiré vaut 0), aucun déplacement, le fond ne change pas ;
 *    la bordure prend la couleur du pastel de la catégorie, le nom se souligne, la flèche apparaît, le pictogramme grossit ;
 *  - `:focus-visible` du lien : même rendu, plus l'anneau primaire ;
 *  - filtrage et recherche passent par `document.startViewTransition`, chaque carte porte un `view-transition-name` unique ;
 *  - liste → fiche : le nom de la carte cliquée (et d'elle seule) est partagé avec le titre de la fiche ; la planche ne l'est pas ;
 *  - fiche → fiche : le sens (précédent / suivant) est posé sur la transition ;
 *  - `prefers-reduced-motion: reduce` : aucune animation (durées calculées à 0, pseudo-éléments de transition sans animation).
 *
 * Aucune assertion ne lit `var()` sous jsdom : tout est mesuré dans Chromium.
 * À lancer contre le serveur du site (`MARKETING_BASE_URL`), de préférence le build de production.
 */

import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

const TILES = 'article[data-cy^="components-card-"]'
const LINK = '.catalog-tile__link'

interface IRecordedTransition {
    heroTitle: number
    heroPlate: number
    types: string[]
    newRootAnimation: string
}

/** Enveloppe `document.startViewTransition` : chaque appel est consigné (noms partagés posés à cet instant, types, animation de la racine). */
async function recordTransitions (page: Page): Promise<void> {
    await page.addInitScript(() => {
        const w = window as unknown as { __vt: unknown[] }
        w.__vt = []
        const original = document.startViewTransition?.bind(document)

        if (!original) return

        document.startViewTransition = ((arg: unknown) => {
            const names = [...document.querySelectorAll('*')].map(el => getComputedStyle(el).viewTransitionName)
            const entry = {
                heroTitle: names.filter(name => name === 'hero-title').length,
                heroPlate: names.filter(name => name === 'hero-plate').length,
                types: [] as string[],
                newRootAnimation: ''
            }
            const transition = original(arg as never)

            w.__vt.push(entry)
            transition.ready.then(() => {
                entry.types = [...(transition as unknown as { types: Set<string> }).types]
                entry.newRootAnimation = getComputedStyle(document.documentElement, '::view-transition-new(root)').animationName
            }).catch(() => {})

            return transition
        }) as typeof document.startViewTransition
    })
}

const recorded = (page: Page): Promise<IRecordedTransition[]> => page.evaluate(() => (window as unknown as { __vt: IRecordedTransition[] }).__vt)

async function hydrated (page: Page): Promise<void> {
    await page.waitForFunction(() => {
        const w = window as unknown as { useNuxtApp?: () => { isHydrating: boolean } }
        return w.useNuxtApp !== undefined && !w.useNuxtApp().isHydrating
    })
}

async function openComponents (page: Page): Promise<void> {
    const baseURL = test.info().project.use.baseURL!
    await page.context().addCookies([
        { name: 'origam-theme', value: 'origam', url: baseURL },
        { name: 'origam-mode', value: 'light', url: baseURL }
    ])
    await page.goto('/components', { waitUntil: 'load' })
    await page.locator(TILES).first().waitFor({ state: 'visible', timeout: 30_000 })
    await hydrated(page)
}

/** Ce qu'on voit d'une carte : bordure, fond, déplacement, voile du lien étiré, soulignement, flèche, pictogramme. */
function readTile (page: Page, index: number) {
    return page.evaluate(i => {
        const tile = document.querySelectorAll<HTMLElement>('article[data-cy^="components-card-"]')[i]!
        const style = getComputedStyle(tile)
        const overlay = tile.querySelector('.catalog-tile__link .origam-btn__overlay')!
        const content = tile.querySelector('.catalog-tile__link .origam-btn__content')!
        const name = tile.querySelector('.catalog-tile__name')
        const icon = tile.querySelector('.catalog-tile__icon')
        const dot = tile.querySelector('.catalog-tile__dot')!
        // Un élément absent se lit « absent » : l'assertion échoue sur sa valeur, elle ne plante pas la lecture.
        const read = (el: Element | null, property: 'opacity' | 'transitionDuration' | 'transform', pseudo?: string) => (el ? getComputedStyle(el, pseudo)[property] : 'absent')

        return {
            border: style.borderTopColor,
            background: style.backgroundColor,
            transform: style.transform,
            overlayOpacity: getComputedStyle(overlay).opacity,
            underline: getComputedStyle(content).backgroundSize,
            arrowOpacity: read(name, 'opacity', '::after'),
            arrowContent: name ? getComputedStyle(name, '::after').content : 'absent',
            arrowAnimation: name ? getComputedStyle(name, '::after').animationName : 'absent',
            iconTransform: read(icon, 'transform'),
            outline: `${ style.outlineStyle } ${ style.outlineWidth }`,
            dot: getComputedStyle(dot).backgroundColor,
            transitionDurations: [style.transitionDuration, getComputedStyle(content).transitionDuration]
        }
    }, index)
}

const settle = (page: Page) => page.waitForTimeout(700)

test.describe('catalogue — survol des cartes (#1730)', () => {
    test.beforeEach(async ({ page }) => {
        await openComponents(page)
    })

    test('le survol ne pose aucun voile ni déplacement : la bordure, le trait d\'encre, la flèche et le pictogramme répondent', async ({ page }) => {
        // Une carte à planche : la carte carrée n'a pas de pictogramme.
        const index = await page.evaluate(() => [...document.querySelectorAll('article[data-cy^="components-card-"]')].findIndex(el => el.querySelector('.catalog-tile__icon')))
        const tile = page.locator(TILES).nth(index)
        const rest = await readTile(page, index)

        expect(rest.underline).toBe('0px 2px')
        expect(rest.arrowContent).toBe('none')

        await tile.hover({ position: { x: 40, y: 40 } })
        await settle(page)

        const hover = await readTile(page, index)

        expect(hover.overlayOpacity).toBe('0')
        expect(hover.transform).toBe('none')
        expect(hover.background).toBe(rest.background)
        expect(hover.border).toBe(hover.dot)
        expect(hover.border).not.toBe(rest.border)
        expect(hover.underline).not.toBe('0px 2px')
        expect(hover.arrowContent).toBe('"→"')
        expect(hover.arrowOpacity).toBe('1')
        expect(hover.iconTransform).not.toBe('none')
        await page.screenshot({ path: test.info().outputPath('survol.png'), clip: (await tile.boundingBox())! })
    })

    test('le :focus-visible du lien donne le même rendu, plus l\'anneau primaire', async ({ page }) => {
        const rest = await readTile(page, 0)

        for (let i = 0; i < 60; i++) {
            await page.keyboard.press('Tab')

            if (await page.evaluate(() => document.activeElement?.matches('.catalog-tile__link') ?? false)) break
        }

        const focused = await page.evaluate(() => document.activeElement?.closest('article')?.getAttribute('data-cy') ?? '')
        const index = await page.evaluate(slug => [...document.querySelectorAll('article[data-cy^="components-card-"]')].findIndex(el => el.getAttribute('data-cy') === slug), focused)

        await settle(page)

        const focus = await readTile(page, index)

        expect(focus.overlayOpacity).toBe('0')
        expect(focus.transform).toBe('none')
        expect(focus.border).toBe(focus.dot)
        expect(focus.underline).not.toBe('0px 2px')
        expect(focus.arrowContent).toBe('"→"')
        expect(focus.arrowOpacity).toBe('1')
        expect(focus.outline).toBe('solid 2px')
        expect(rest.outline.startsWith('none')).toBe(true)
        await page.screenshot({ path: test.info().outputPath('focus.png'), clip: (await page.locator(TILES).nth(index).boundingBox())! })
    })

    test('sous prefers-reduced-motion, les transitions de la carte durent 0', async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' })
        await page.locator(TILES).first().hover({ position: { x: 40, y: 40 } })

        const hover = await readTile(page, 0)

        // Le socle du site ramène les durées à 0,01 ms sous reduced-motion : aucune animation perceptible.
        expect(hover.transitionDurations.map(parseFloat).every(seconds => seconds <= 0.001)).toBe(true)
        expect(hover.arrowAnimation).toBe('none')
    })
})

test.describe('catalogue — transitions (#1730)', () => {
    test('le filtrage et la recherche passent par startViewTransition, chaque carte a un nom unique', async ({ page }) => {
        await recordTransitions(page)
        await openComponents(page)

        const names = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.catalog-mosaic__item:not(.catalog-mosaic__item--air)')].map(el => getComputedStyle(el).viewTransitionName))

        expect(names.length).toBeGreaterThan(3)
        expect(names.every(name => name.startsWith('tile-'))).toBe(true)
        expect(new Set(names).size).toBe(names.length)

        const before = (await recorded(page)).length
        const count = await page.locator(TILES).count()

        await page.locator('[data-cy^="components-category-"]:not([data-cy$="-category-all"])').first().click()
        await expect.poll(async () => page.locator(TILES).count()).toBeLessThan(count)
        expect((await recorded(page)).length).toBeGreaterThan(before)

        const afterFilter = (await recorded(page)).length

        await page.locator('[data-cy="components-search"] input').fill('btn')
        await expect.poll(async () => (await recorded(page)).length).toBeGreaterThan(afterFilter)
    })

    test('une très longue liste (/interfaces, ~1 000 cartes) ne nomme aucune carte et n\'appelle jamais startViewTransition, au filtrage comme au retour', async ({ page }) => {
        // Le contrat est structurel, pas chronométré : un budget de temps absolu mesure le runner (CI : > 2 s pour le filtre, 16 à 30 s pour le test),
        // pas le code. Le CPU ralenti garde la lenteur réaliste ; les attentes sont des conditions, avec une limite large.
        test.setTimeout(180_000)
        await recordTransitions(page)

        const baseURL = test.info().project.use.baseURL!
        await page.context().addCookies([{ name: 'origam-theme', value: 'origam', url: baseURL }])
        await page.goto('/interfaces', { waitUntil: 'load' })
        await page.locator('article[data-cy^="interfaces-card-"]').first().waitFor({ state: 'visible', timeout: 60_000 })
        await hydrated(page)

        const cards = page.locator('article[data-cy^="interfaces-card-"]')
        const total = await cards.count()
        const named = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.catalog-mosaic__item')].filter(el => getComputedStyle(el).viewTransitionName !== 'none').length)

        expect(total).toBeGreaterThan(500)
        expect(named).toBe(0)

        const cdp = await page.context().newCDPSession(page)

        await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })

        const search = page.locator('[data-cy="interfaces-search"] input')
        const started = Date.now()

        await search.fill('IAccentColorProps')
        await expect(page).toHaveURL(/[?&]q=/, { timeout: 60_000 })
        await expect.poll(() => cards.count(), { timeout: 60_000 }).toBeLessThan(total)

        const filtered = Date.now() - started

        await search.fill('')
        await expect.poll(() => cards.count(), { timeout: 120_000 }).toBeGreaterThanOrEqual(total - 5)

        // Durées consignées pour le diagnostic en CI ; elles ne sont pas assertées.
        test.info().annotations.push({ type: 'durees', description: `filtre ${ filtered } ms, retour à la liste ${ Date.now() - started - filtered } ms (CPU 4×)` })
        console.log(`[#1779] /interfaces, CPU 4× : filtre ${ filtered } ms, retour ${ Date.now() - started - filtered } ms`)

        expect(await recorded(page)).toEqual([])
    })

    test('les durées de transition sont celles du DS', async ({ page }) => {
        await openComponents(page)

        const group = await page.evaluate(async () => {
            const transition = document.startViewTransition(() => {})
            await transition.ready

            return getComputedStyle(document.documentElement, '::view-transition-group(root)').animationDuration
        })

        expect(group).toBe('0.4s')
    })

    test('sous prefers-reduced-motion, les pseudo-éléments de transition n\'animent rien', async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' })
        await openComponents(page)

        const animation = await page.evaluate(async () => {
            const transition = document.startViewTransition(() => {})
            await transition.ready

            return ['group', 'old', 'new'].map(part => getComputedStyle(document.documentElement, `::view-transition-${ part }(root)`).animationName)
        })

        expect(animation).toEqual(['none', 'none', 'none'])
    })

    test('liste → fiche : seul le nom de la carte cliquée est partagé avec le titre de la fiche, la planche ne l\'est pas', async ({ page }) => {
        await recordTransitions(page)
        await openComponents(page)

        // Une carte à planche (horizontale ou verticale) : la carte carrée n'en a pas.
        const tile = page.locator(`${ TILES }:has(.catalog-tile__plate)`).first()
        const slug = (await tile.getAttribute('data-cy'))!.replace('components-card-', '')

        await tile.locator(LINK).click()
        await page.waitForURL(`**/components/${ slug }`)
        await expect(page.locator('[data-cy="catalog-fiche"]')).toBeVisible()

        const calls = await recorded(page)
        const navigation = calls.find(call => call.heroTitle > 0)!

        expect(navigation).toBeTruthy()
        expect(navigation.heroTitle).toBe(1)
        expect(navigation.heroPlate).toBe(0)

        const header = await page.evaluate(() => ({
            plate: getComputedStyle(document.querySelector('article:not(.catalog-index) > .enso-page-header')!).viewTransitionName,
            title: getComputedStyle(document.querySelector('article:not(.catalog-index) .enso-page-header__title')!).viewTransitionName
        }))

        expect(header).toEqual({ plate: 'none', title: 'hero-title' })
    })

    test('fiche → fiche : le sens de la navigation est posé sur la transition', async ({ page }) => {
        await recordTransitions(page)
        await openComponents(page)
        await page.locator(TILES).nth(2).locator(LINK).click()
        await page.waitForURL(/\/components\/[^/]+$/)
        await hydrated(page)

        const before = (await recorded(page)).length

        await page.locator('[data-cy="catalog-next"]').click()
        await expect.poll(async () => (await recorded(page)).length).toBeGreaterThan(before)
        await expect.poll(async () => (await recorded(page)).at(-1)!.types).toEqual(['next'])
        expect((await recorded(page)).at(-1)!.newRootAnimation).toBe('catalog-vt-in-end')

        const afterNext = (await recorded(page)).length

        await page.locator('[data-cy="catalog-prev"]').click()
        await expect.poll(async () => (await recorded(page)).length).toBeGreaterThan(afterNext)
        await expect.poll(async () => (await recorded(page)).at(-1)!.types).toEqual(['prev'])
    })
})
