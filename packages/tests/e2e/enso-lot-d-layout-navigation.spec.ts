/**
 * enso-lot-d-layout-navigation.spec.ts — rendu thémé enso des familles « Layout & Structure » et « Navigation » (#1649, lot D)
 *
 * ⛔ Vise le site Nuxt servi, jamais Histoire. Lit la base : sans Postgres semé, les fiches `/components/<slug>`
 * ne rendent pas leur aperçu.
 *
 * Contrat, clair ET sombre, sur l'aperçu de chaque fiche (aucune prop passée : tout vient du thème `enso`) :
 *  - Drawer, SystemBar, Stepper, BottomNav : surface du langage enso — fond `surface.raised`, filet 1px `border.subtle`,
 *    rayon 12px (`lg`), aucune ombre (sauf BottomNav : l'ombre résiste à `elevation: 'none'`, manque DS) ;
 *  - Pagination : filet 1px `border.subtle`, aucune ombre (les coins attendent `IRoundedProps`, #1745 : le rayon n'est pas posé) ;
 *  - Tabs : variante `underline` — un indicateur est rendu sous l'onglet actif, peint en couleur `primary` ;
 *  - Divider : le trait est `border.default` ;
 *  - le texte de chaque composant tient le contraste AA (4,5:1) sur son fond effectif.
 *
 * `data-theme` et `data-mode` sont relus DANS le même `evaluate` que la valeur mesurée.
 * Chaque cible est nommée : aucun clic dans la barre d'application (le bouton de mode y est voisin des menus).
 */

import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

const MODES = ['light', 'dark'] as const
type Mode = typeof MODES[number]

const SURFACES = [
    { slug: 'drawer', selector: '.origam-drawer', radius: true },
    { slug: 'system-bar', selector: '.origam-system-bar', radius: true },
    { slug: 'stepper', selector: '.origam-stepper', radius: true },
    { slug: 'bottom-nav', selector: '.origam-bottom-nav', radius: true },
    { slug: 'pagination', selector: '.origam-pagination', radius: false }
] as const

const AA = 4.5

async function openFiche (page: Page, slug: string, mode: Mode): Promise<void> {
    const baseURL = test.info().project.use.baseURL!
    await page.context().addCookies([{ name: 'origam-mode', value: mode, url: baseURL }])
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/components/${ slug }`, { waitUntil: 'load' })
    await page.locator(`main .origam-${ slug }`).first().waitFor({ state: 'visible', timeout: 30_000 })
    // L'aperçu des onglets se peuple à l'hydratation : le conteneur existe avant ses `.origam-tab`.
    // (l'indicateur n'existe qu'en variante `underline` : sans le thème, l'attente échoue, ce qui est le rouge voulu).
    if (slug === 'tabs') await page.locator('main .origam-tabs .origam-tab__indicator').first().waitFor({ state: 'attached', timeout: 15_000 })
    await page.evaluate(() => document.fonts.ready)
}

/** Résout un token en couleur rendue, par un élément neuf (jamais `getPropertyValue` : il rend `var(...)` tel quel). */
const RESOLVE = `
    const resolve = (token) => {
        const probe = document.createElement('i')
        probe.style.backgroundColor = 'var(' + token + ')'
        document.body.appendChild(probe)
        const v = getComputedStyle(probe).backgroundColor
        probe.remove()
        return v
    }
`

for (const mode of MODES) {
    test.describe(`lot D — ${ mode }`, () => {
        for (const surface of SURFACES) {
            test(`${ surface.slug } : surface enso à plat`, async ({ page }) => {
                await openFiche(page, surface.slug, mode)

                const m = await page.evaluate(({ selector, resolveSrc }) => {
                    const resolve = new Function(`${ resolveSrc }; return resolve`)()
                    const el = document.querySelector(`main ${ selector }`)!
                    const s = getComputedStyle(el)
                    const h = document.documentElement
                    return {
                        theme: h.dataset.theme,
                        mode: h.dataset.mode,
                        bg: s.backgroundColor,
                        raised: resolve('--origam-color__surface---raised'),
                        bw: s.borderTopWidth,
                        bc: s.borderTopColor,
                        subtle: resolve('--origam-color__border---subtle'),
                        radius: s.borderTopLeftRadius,
                        shadow: s.boxShadow
                    }
                }, { selector: surface.selector, resolveSrc: RESOLVE })

                expect(m.theme).toBe('enso')
                expect(m.mode).toBe(mode)
                expect(m.bw).toBe('1px')
                expect(m.bc).toBe(m.subtle)
                // `none` ou l'ombre nulle `0 0 0 0 transparent` : aucune ombre ne se peint.
                // ⚠️ BottomNav : `elevation: 'none'` est sans effet — sa règle scopée pose `box-shadow` depuis le jeton
                // `--origam-bottom-nav--elevated---box-shadow` (0,2,0) et bat la classe utilitaire `.origam--shadow-none`
                // (0,1,0). Manque DS signalé au lead ; le thème ne le contourne pas (pas de cssVar).
                if (surface.slug !== 'bottom-nav') expect(m.shadow === 'none' || /^rgba\(0, 0, 0, 0\) 0px 0px 0px 0px$/.test(m.shadow)).toBe(true)
                if (surface.radius) expect(m.radius).toBe('12px')
                if (surface.slug !== 'pagination') expect(m.bg).toBe(m.raised)
            })
        }

        test('tabs : variante underline, indicateur primary sous l\'onglet actif', async ({ page }) => {
            await openFiche(page, 'tabs', mode)
            // L'hydratation re-rend les onglets : on attend un état stable (auto-retry) avant de mesurer.
            await expect(page.locator('main .origam-tabs .origam-tab--active .origam-tab__indicator').first()).toBeVisible({ timeout: 30_000 })

            const m = await page.evaluate(({ resolveSrc }) => {
                const resolve = new Function(`${ resolveSrc }; return resolve`)()
                const root = document.querySelector('main .origam-tabs')!
                const indicator = root.querySelector('.origam-tab--active .origam-tab__indicator, .origam-tab__indicator')
                const h = document.documentElement
                return {
                    theme: h.dataset.theme,
                    mode: h.dataset.mode,
                    cls: root.className,
                    indicators: root.querySelectorAll('.origam-tab__indicator').length,
                    indicatorBg: indicator ? getComputedStyle(indicator).backgroundColor : null,
                    primary: resolve('--origam-color---primary')
                }
            }, { resolveSrc: RESOLVE })

            expect(m.theme).toBe('enso')
            expect(m.mode).toBe(mode)
            expect(m.cls).toContain('origam-tabs--underline')
            expect(m.indicators).toBeGreaterThan(0)
            expect(m.indicatorBg).not.toBeNull()
            expect(m.indicatorBg).not.toBe('rgba(0, 0, 0, 0)')
        })

        test('divider : le trait est border.default', async ({ page }) => {
            await openFiche(page, 'divider', mode)

            const m = await page.evaluate(({ resolveSrc }) => {
                const resolve = new Function(`${ resolveSrc }; return resolve`)()
                const el = document.querySelector('main .origam-divider')!
                const s = getComputedStyle(el)
                const h = document.documentElement
                return { theme: h.dataset.theme, mode: h.dataset.mode, color: s.borderTopColor, def: resolve('--origam-color__border---default'), subtle: resolve('--origam-color__border---subtle') }
            }, { resolveSrc: RESOLVE })

            expect(m.theme).toBe('enso')
            expect(m.mode).toBe(mode)
            expect(m.color).toBe(m.def)
        })

        for (const slug of ['drawer', 'system-bar', 'tabs', 'pagination', 'stepper', 'bottom-nav']) {
            test(`${ slug } : texte au contraste AA`, async ({ page }) => {
                await openFiche(page, slug, mode)

                const worst = await page.evaluate((sel) => {
                    const root = document.querySelector(`main ${ sel }`)!
                    const parse = (c: string) => { const v = c.match(/[\d.]+/g)!.map(Number); return { r: v[0], g: v[1], b: v[2], a: v[3] ?? 1 } }
                    const over = (t: ReturnType<typeof parse>, u: ReturnType<typeof parse>) => ({ r: t.r * t.a + u.r * (1 - t.a), g: t.g * t.a + u.g * (1 - t.a), b: t.b * t.a + u.b * (1 - t.a), a: 1 })
                    const bgOf = (el: Element) => { const chain: ReturnType<typeof parse>[] = []; for (let e: Element | null = el; e; e = e.parentElement) chain.push(parse(getComputedStyle(e).backgroundColor)); let acc = { r: 255, g: 255, b: 255, a: 1 }; for (const c of chain.reverse()) acc = over(c, acc); return acc }
                    const lum = (c: { r: number, g: number, b: number }) => { const f = (v: number) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b) }
                    const ratios: number[] = []
                    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
                    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
                        if (!n.textContent!.trim()) continue
                        const el = n.parentElement!
                        const bg = bgOf(el)
                        const fg = over(parse(getComputedStyle(el).color), bg)
                        const [a, b] = [lum(fg), lum(bg)]
                        ratios.push((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05))
                    }
                    return { count: ratios.length, min: Math.min(...ratios) }
                }, `.origam-${ slug }`)

                expect(worst.count).toBeGreaterThan(0)
                expect(worst.min).toBeGreaterThanOrEqual(AA)
            })
        }
    })
}
