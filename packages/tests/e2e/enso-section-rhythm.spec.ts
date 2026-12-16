/**
 * enso-section-rhythm.spec.ts — rythme de fonds et jonctions des pages hors fiches (#1620), dont /installation (#1622)
 *
 * Règle (`EnsoSection`) : la bande qui ENTRE peint la jonction dans sa propre couleur.
 *   vers overlay -> lavis montant ; retour vers default -> bord de pinceau sec ; vers sunken -> double
 *   lavis ; même fond -> RIEN (jamais de filet) ; sous l'en-tête -> lavis court (100 px, 60 sous 860)
 *   qui passe SOUS le texte de l'en-tête.
 *
 * Contrat, clair ET sombre, à 1440 et 390 px :
 *  - chaque page a le nombre de bandes attendu, chacune sur la surface attendue ;
 *  - le fond rendu de la bande est celui de sa surface (en sombre, `sunken` rend `overlay`, comme la home) ;
 *  - la jonction de chaque bande suit la règle, calculée ICI depuis la bande qui la précède dans le DOM ;
 *  - une jonction n'existe que par un pseudo-élément : entre deux fonds identiques, ni `::before` ni
 *    `::after`, et aucune bordure ;
 *  - sous l'en-tête, le lavis fait 100 px (60 sous 860 px) et l'en-tête (`z-index: 2`) et le contenu des bandes
 *    (`z-index: 2`) sont peints AU-DESSUS du lavis (`z-index: 1`) : il passe sous le texte, jamais dessus ;
 *  - aucun trait violet ou doré aux jonctions : seul le fond de la bande est peint.
 */

import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

type Surface = 'default' | 'overlay' | 'sunken'
type Junction = 'none' | 'wash' | 'edge' | 'double' | 'header'

interface IPageContract {
    path: string
    /** Surfaces attendues, dans l'ordre ; absent : on ne contrôle que la règle de jonction. */
    surfaces?: Surface[]
}

// /theming n'a plus de bande : le code généré vit dans une modale (#1686). Les listes : bande des catégories, puis mosaïque (#1680).
const PAGES: IPageContract[] = [
    { path: '/legal', surfaces: ['overlay', 'overlay', 'overlay'] },
    { path: '/privacy', surfaces: ['overlay', 'overlay', 'overlay', 'overlay', 'overlay', 'overlay'] },
    { path: '/contact', surfaces: ['overlay'] },
    { path: '/wireframe', surfaces: ['overlay'] },
    // #1648 : démo sur papier, forces sur lavande (mosaïque), « ce qui manque » sur papier, cas d'usage en sunken.
    { path: '/why-origam', surfaces: ['default', 'overlay', 'default', 'sunken'] },
    { path: '/stability' },
    // #1648 (direction A validée) : /roadmap = chiffres, frise des horizons, index du catalogue ; /changelog = une seule bande (la frise).
    // Les deux finissent en overlay : le ciel du CTA global part de la dernière bande (#1619).
    { path: '/roadmap', surfaces: ['overlay', 'default', 'overlay'] },
    { path: '/changelog', surfaces: ['overlay'] },
    { path: '/support', surfaces: ['default', 'overlay'] },
    { path: '/installation', surfaces: ['default', 'overlay', 'default', 'sunken', 'default', 'overlay'] },
    ...['components', 'composables', 'consts', 'directives', 'enums', 'interfaces', 'types', 'utils'].map(slug => ({ path: `/${ slug }`, surfaces: ['overlay', 'default'] as Surface[] }))
]

const MODES = ['light', 'dark'] as const
const VIEWPORTS = [{ width: 1440, height: 900 }, { width: 390, height: 844 }] as const

/** La règle, écrite ici une seconde fois à dessein : `previous` est la bande d'avant, `header` sous l'en-tête. */
function expectedJunction (previous: Surface | 'header', surface: Surface): Junction {
    if (previous === surface) return 'none'
    if (previous === 'header') return surface === 'default' ? 'none' : 'header'
    return { overlay: 'wash', default: 'edge', sunken: 'double' }[surface] as Junction
}

interface IBand {
    surface: Surface
    junction: Junction
    previous: Surface | 'header' | null
    background: string
    isolation: string
    borderTop: string
    borderBottom: string
    before: { content: string, height: number, zIndex: string }
    after: { content: string }
    expectedBackground: string
    headerBottom: number
    headerZIndex: string
    top: number
}

async function open (page: Page, path: string, mode: 'light' | 'dark'): Promise<void> {
    const baseURL = test.info().project.use.baseURL!
    await page.context().addCookies([
        { name: 'origam-theme', value: 'origam', url: baseURL },
        { name: 'origam-mode', value: mode, url: baseURL }
    ])
    await page.goto(path, { waitUntil: 'load' })
    await page.locator('[data-enso-section]').first().waitFor({ state: 'attached', timeout: 30_000 })
    // En dev, le SCSS des SFC est injecté après `load` : on attend la règle de fond de la bande.
    await page.waitForFunction(() => getComputedStyle(document.querySelector('[data-enso-section]')!).position === 'relative', undefined, { timeout: 30_000 })
}

function readBands (page: Page): Promise<IBand[]> {
    return page.evaluate(() => {
        const resolve = (token: string): string => {
            const probe = document.createElement('div')
            probe.style.backgroundColor = `var(${ token })`
            document.body.append(probe)
            const color = getComputedStyle(probe).backgroundColor
            probe.remove()
            return color
        }
        const dark = document.documentElement.getAttribute('data-mode') === 'dark'

        return [...document.querySelectorAll<HTMLElement>('[data-enso-section]')].map((el) => {
            const surface = el.dataset.surface as Surface
            const sibling = el.previousElementSibling
            const previous = sibling?.matches('[data-enso-section]')
                ? (sibling as HTMLElement).dataset.surface as Surface
                : sibling?.matches('[data-cy="enso-page-header"]') ? 'header' : null
            const cs = getComputedStyle(el)
            const before = getComputedStyle(el, '::before')
            const token = surface === 'sunken' && dark ? 'overlay' : surface

            return {
                surface,
                junction: el.dataset.junction as Junction,
                previous,
                background: cs.backgroundColor,
                isolation: cs.isolation,
                borderTop: cs.borderTopWidth,
                borderBottom: cs.borderBottomWidth,
                before: { content: before.content, height: parseFloat(before.height), zIndex: before.zIndex },
                after: { content: getComputedStyle(el, '::after').content },
                expectedBackground: resolve(`--origam-color__surface---${ token }`),
                headerBottom: sibling ? Math.round(sibling.getBoundingClientRect().bottom) : -1,
                headerZIndex: sibling ? getComputedStyle(sibling).zIndex : 'none',
                top: Math.round(el.getBoundingClientRect().top)
            }
        })
    })
}

for (const { path, surfaces } of PAGES) {
    for (const mode of MODES) {
        for (const viewport of VIEWPORTS) {
            test.describe(`${ path } — ${ mode } ${ viewport.width }px`, () => {
                test.use({ viewport })

                test('chaque bande a sa surface, son fond, et la jonction que la règle prescrit', async ({ page }) => {
                    await open(page, path, mode)
                    const bands = await readBands(page)

                    if (surfaces) {
                        expect(bands.map(b => b.surface)).toEqual(surfaces)
                    } else {
                        expect(bands.length).toBeGreaterThan(0)
                    }
                    for (const band of bands) {
                        expect(band.background).toBe(band.expectedBackground)
                        // Jamais de filet : la bande se distingue par son fond, pas par un trait.
                        expect(band.borderTop).toBe('0px')
                        expect(band.borderBottom).toBe('0px')
                        if (band.previous !== null) {
                            expect(band.junction).toBe(expectedJunction(band.previous, band.surface))
                        }
                    }
                })

                test('la jonction n\'existe que par un pseudo-élément, et jamais entre deux fonds identiques', async ({ page }) => {
                    await open(page, path, mode)
                    const bands = await readBands(page)

                    for (const band of bands) {
                        const paints = band.junction !== 'none'
                        expect(band.before.content !== 'none', `::before de ${ band.surface } (${ band.junction })`).toBe(paints)
                        expect(band.after.content !== 'none', `::after de ${ band.surface } (${ band.junction })`).toBe(band.junction === 'double')
                    }
                    const first = bands.find(b => b.previous !== null && b.previous === b.surface)
                    if (first) {
                        expect(first.junction).toBe('none')
                    }
                })

                test('sous l\'en-tête : lavis de 100 px (60 sous 860), derrière le texte de l\'en-tête', async ({ page }) => {
                    await open(page, path, mode)
                    const bands = await readBands(page)
                    const wash = bands.find(b => b.junction === 'header')

                    // #1936 — le contrat décide, jamais l'absence de lavis : une première bande sur le fond de l'en-tête n'en porte pas
                    // (`expectedJunction('header', 'default')` = 'none') ; toute autre en porte un.
                    expect(bands[0]?.previous, 'la première bande suit l\'en-tête').toBe('header')
                    if (bands[0].surface === 'default') {
                        expect(wash, 'fond identique à celui de l\'en-tête : aucun lavis').toBeUndefined()
                        return
                    }
                    expect(wash, 'lavis sous l\'en-tête').toBeDefined()
                    expect(Math.round(wash!.before.height)).toBe(viewport.width <= 860 ? 61 : 101)
                    // Le lavis est à `z-index: 1` ; l'en-tête, à `z-index: 2`, passe AU-DESSUS : jamais sur son texte.
                    expect(wash!.before.zIndex).toBe('1')
                    expect(Number(wash!.headerZIndex)).toBeGreaterThan(Number(wash!.before.zIndex))
                    // Le lavis démarre dans l'en-tête, jamais plus haut que sa marge.
                    expect(wash!.top - wash!.headerBottom).toBe(0)
                })
            })
        }
    }
}

test.describe('table de jonctions — même fond, rien', () => {
    test('la règle ne peint rien entre deux fonds identiques, quel que soit le fond', () => {
        for (const surface of ['default', 'overlay', 'sunken'] as const) {
            expect(expectedJunction(surface, surface)).toBe('none')
        }
        expect(expectedJunction('header', 'default')).toBe('none')
    })
})
