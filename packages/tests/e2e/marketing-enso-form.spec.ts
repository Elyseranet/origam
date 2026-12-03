/**
 * Enso, famille Form & Input — le thème habille les contrôles de la famille (#1649, lot B)
 *
 * ⛔ Vise le site Nuxt servi (jamais Histoire), sur les aperçus « Playground » des fiches
 * `/components/<slug>`, en clair ET en sombre. Lit la base : sans Postgres semé, les fiches sont vides.
 *
 * Ce que le bloc `components` d'`enso.theme.ts` pose pour la famille, mesuré en navigateur réel :
 *  - Btn      : `variant: 'tonal'`, `rounded: 'lg'` (12 px), `elevation: 'none'` (sur le parent, le Btn du
 *               playground sort en `variant-text`) ;
 *  - Checkbox / Radio : `color: 'primary'` (la coche, le point et leur libellé prennent le violet du site) ;
 *  - SliderField : `color: 'primary'` (rail rempli et pouce en violet) ;
 *  - FileField, OtpInputField, ColorPickerField, DatePickerField : `rounded: 'lg'` (12 px), contour (`outlined`) ;
 *  - Switch : volontairement ABSENT du thème tant que #1661 est ouvert — la piste active reste grise et un pouce
 *    violet y tombe à 1,14:1. Le test le garde : la piste et le pouce restent à plus de 3:1.
 *
 * Contraste AA lu dans chaque mode : texte >= 4,5:1, interface >= 3:1.
 *
 * ⛔ `data-theme` / `data-mode` sont relus DANS le même `evaluate` que les valeurs mesurées : une sonde qui
 * clique à l'aveugle dans la barre d'application bascule le mode et mesure l'inverse sans le dire.
 */
import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

const MODES = ['light', 'dark'] as const
type TMode = typeof MODES[number]

const STAGE = '[data-cy="playground-preview-stage"]'
const INSTANCE = '[data-cy="playground-preview-instance"]'
const FLAT_SHADOWS = ['none', 'rgba(0, 0, 0, 0) 0px 0px 0px 0px']

async function openFiche (page: Page, slug: string, mode: TMode): Promise<void> {
    const baseURL = test.info().project.use.baseURL!
    await page.context().addCookies([{ name: 'origam-mode', value: mode, url: baseURL }])
    await page.goto(`/components/${ slug }`, { waitUntil: 'load' })
    await page.locator(`${ STAGE } ${ INSTANCE }`).first().waitFor({ state: 'visible', timeout: 60_000 })
    await page.evaluate(() => document.fonts.ready)
}

interface IMeasure {
    theme: string | null
    mode: string | null
    /** `color` du premier élément portant `selector` dans l'instance du playground. */
    color: string
    primary: string
    page: string
    ratios: { text: number, ui: number }
    radius: string
    shadow: string
    cls: string
}

/**
 * Une seule lecture synchrone : attributs d'identité, valeur mesurée, couleurs de référence résolues par les
 * tokens (jamais une valeur en dur) et rapports de contraste.
 */
function measure (page: Page, selector: string, uiFill: 'color' | 'background'): Promise<IMeasure> {
    return page.evaluate(({ selector, uiFill, stage, instance }) => {
        const root = document.documentElement
        const resolve = (token: string, prop: 'color' | 'backgroundColor') => {
            const probe = document.createElement('span')
            probe.style[prop] = `var(${ token })`
            document.body.append(probe)
            const value = getComputedStyle(probe)[prop]
            probe.remove()
            return value
        }
        const channels = (css: string): number[] => {
            const m = css.match(/[\d.]+/g)!.map(Number)
            return css.startsWith('color(') ? m.slice(0, 3).map(v => v * 255) : m.slice(0, 3)
        }
        const lum = (c: number[]) => {
            const f = (v: number) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4 }
            return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2])
        }
        const ratio = (a: string, b: string) => {
            const [hi, lo] = [lum(channels(a)), lum(channels(b))].sort((x, y) => y - x)
            return (hi + 0.05) / (lo + 0.05)
        }

        const host = document.querySelector(`${ stage } ${ instance }`)!
        const el = (host.matches(selector) ? host : host.querySelector(selector)) as HTMLElement
        const cs = getComputedStyle(el)
        const pageBg = resolve('--origam-color__surface---default', 'backgroundColor')
        const primary = resolve('--origam-color__action--primary---fgSubtle', 'color')
        const painted = uiFill === 'color' ? cs.color : cs.backgroundColor
        const label = host.querySelector('.origam-label')
        return {
            theme: root.dataset.theme ?? null,
            mode: root.dataset.mode ?? null,
            color: cs.color,
            primary,
            page: pageBg,
            ratios: { text: ratio(label ? getComputedStyle(label).color : cs.color, pageBg), ui: ratio(painted, pageBg) },
            radius: cs.borderTopLeftRadius,
            shadow: cs.boxShadow,
            cls: el.className
        }
    }, { selector, uiFill, stage: STAGE, instance: INSTANCE })
}

for (const mode of MODES) {
    test.describe(`enso — Form & Input — ${ mode }`, () => {
        test.use({ viewport: { width: 1440, height: 1000 }, colorScheme: mode })

        test('Btn : tonal, 12 px, sans ombre', async ({ page }) => {
            await openFiche(page, 'btn', mode)
            const m = await measure(page, '.origam-btn', 'background')

            expect([m.theme, m.mode]).toEqual(['enso', mode])
            expect(m.cls).toContain('origam-btn--variant-tonal')
            expect(m.radius).toBe('12px')
            expect(FLAT_SHADOWS).toContain(m.shadow)
        })

        test('Checkbox : coche et libellé au violet du site, AA', async ({ page }) => {
            await openFiche(page, 'checkbox', mode)
            const m = await measure(page, '.origam-icon', 'color')

            expect([m.theme, m.mode]).toEqual(['enso', mode])
            expect(m.color).toBe(m.primary)
            expect(m.ratios.ui).toBeGreaterThanOrEqual(3)
            expect(m.ratios.text).toBeGreaterThanOrEqual(4.5)
        })

        test('Radio : point au violet du site, AA', async ({ page }) => {
            await openFiche(page, 'radio', mode)
            const m = await measure(page, '.origam-icon', 'color')

            expect([m.theme, m.mode]).toEqual(['enso', mode])
            expect(m.color).toBe(m.primary)
            expect(m.ratios.ui).toBeGreaterThanOrEqual(3)
            expect(m.ratios.text).toBeGreaterThanOrEqual(4.5)
        })

        test('SliderField : rail rempli au violet du site, >= 3:1', async ({ page }) => {
            await openFiche(page, 'slider-field', mode)
            const m = await measure(page, '.origam-slider-field-track__fill', 'background')

            expect([m.theme, m.mode]).toEqual(['enso', mode])
            expect(m.ratios.ui).toBeGreaterThanOrEqual(3)
        })

        test('Switch : sans color tant que #1661 est ouvert — pouce lisible sur la piste (>= 3:1)', async ({ page }) => {
            await openFiche(page, 'switch', mode)
            const ratio = await page.evaluate(({ stage, instance }) => {
                const host = document.querySelector(`${ stage } ${ instance }`)!
                const track = getComputedStyle(host.querySelector('.origam-switch-track')!).backgroundColor
                const thumb = getComputedStyle(host.querySelector('.origam-switch__thumb')!).backgroundColor
                const channels = (css: string) => {
                    const m = css.match(/[\d.]+/g)!.map(Number)
                    return css.startsWith('color(') ? m.slice(0, 3).map(v => v * 255) : m.slice(0, 3)
                }
                const lum = (c: number[]) => {
                    const f = (v: number) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4 }
                    return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2])
                }
                const [hi, lo] = [lum(channels(track)), lum(channels(thumb))].sort((x, y) => y - x)
                return { value: (hi + 0.05) / (lo + 0.05), mode: document.documentElement.dataset.mode }
            }, { stage: STAGE, instance: INSTANCE })

            expect(ratio.mode).toBe(mode)
            expect(ratio.value).toBeGreaterThan(3)
        })

        for (const slug of ['file-field', 'otp-input-field', 'color-picker-field', 'date-picker-field']) {
            test(`${ slug } : contour, 12 px`, async ({ page }) => {
                await openFiche(page, slug, mode)
                const m = await measure(page, '.origam-field', 'background')

                expect([m.theme, m.mode]).toEqual(['enso', mode])
                expect(m.radius).toBe('12px')
            })
        }
    })
}
