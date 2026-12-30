/**
 * Famille Feedback & Status du thème enso (#1649, lot A) — rendu thémé des fiches /components/alert,
 * /components/skeleton et /components/empty-state.
 *
 * Contrat :
 *  - Alert, direction A : teintée par statut via la prop `tonal` (#1744), sans cssVar. Fond translucide du statut,
 *    texte `fgSubtle`, filet 1px au ton du statut, rayon 12 px, sans ombre ; contraste du texte >= 5,26 en clair
 *    et >= 6,01 en sombre (mesuré par le designer et par #1754), pour chacun des 4 statuts ;
 *  - Skeleton : fond `surface.overlay`, sans rayon forcé (la variante `circular` reste ronde) ;
 *  - EmptyState : icône `primary` pour tous les presets.
 * `data-theme` et `data-mode` sont relus DANS le même `evaluate` que la valeur, pour ne jamais confondre les modes.
 */
import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

const BASE_URL = process.env.MARKETING_BASE_URL ?? 'http://localhost:3000'
const MIN_CONTRAST = { light: 5.26, dark: 6.01 } as const
const STATUSES = ['success', 'error', 'warning', 'info'] as const

interface IAlertMeasure { status: string, bg: string, color: string, backdrop: string[], paper: string[], radius: string, borderWidth: string, borderColor: string, shadow: string }
interface IMeasure { theme: string | null, mode: string | null, alerts: IAlertMeasure[] }

async function open (page: Page, slug: string, root: string, radius: string | null = '12px'): Promise<void> {
  await page.goto(`${BASE_URL}/components/${slug}`, { waitUntil: 'domcontentloaded', timeout: 180_000 })
  await page.waitForSelector(root, { state: 'attached', timeout: 120_000 })
  await page.evaluate(() => document.fonts.ready)
  // Le SCSS des SFC est injecté après `load` en dev : on attend que le rayon thémé soit peint.
  if (radius) await page.waitForFunction(sel => getComputedStyle(document.querySelector(sel.root)!).borderTopLeftRadius === sel.radius, { root, radius }, { timeout: 60_000 })
}

function channels (rgb: string): [number, number, number, number] {
  const [r, g, b, a = 1] = (rgb.match(/[\d.]+/g) ?? []).map(Number)
  // `color(srgb 0.97 0.96 0.95 / 0.5)` : composantes en 0..1.
  return rgb.startsWith('color(srgb') ? [r * 255, g * 255, b * 255, a] : [r, g, b, a]
}

/** Superpose `top` (éventuellement translucide) sur `bottom`. */
function over (bottom: string, top: string): string {
  const [r, g, b, a] = channels(top)
  const [br, bg, bb] = channels(bottom)
  return `rgb(${r * a + br * (1 - a)}, ${g * a + bg * (1 - a)}, ${b * a + bb * (1 - a)})`
}

function luminance (rgb: string): number {
  const [r, g, b] = channels(rgb).slice(0, 3).map(v => v / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast (a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

for (const mode of ['light', 'dark'] as const) {
  test.describe(`feedback & status enso — ${mode}`, () => {
    test.use({ viewport: { width: 1440, height: 900 }, colorScheme: mode })
    // Première visite d'une fiche sur le serveur de dev : compilation à froid, plus longue que les 30 s par défaut.
    test.setTimeout(240_000)

    test.beforeEach(async ({ context }) => {
      await context.addCookies([{ name: 'origam-mode', value: mode, url: BASE_URL }])
    })

    test('Alert : teintée par statut, filet au ton du statut, rayon 12 px, sans ombre, contraste AA', async ({ page }) => {
      await open(page, 'alert', '.origam-alert')
      const m: IMeasure = await page.evaluate((statuses) => {
        const h = document.documentElement
        // Pile des fonds peints derrière l'alerte (les translucides se superposent), de la racine vers l'alerte.
        const layers = (el: Element | null): string[] => {
          const out: string[] = []
          for (let n = el; n; n = n.parentElement) out.unshift(getComputedStyle(n).backgroundColor)
          return out
        }
        return {
          theme: h.getAttribute('data-theme'),
          mode: h.getAttribute('data-mode'),
          alerts: statuses.map((status) => {
            const el = document.querySelector(`.origam-alert--${status}`)!
            const c = getComputedStyle(el)
            return { status, bg: c.backgroundColor, color: c.color, backdrop: layers(el.parentElement), paper: layers(document.body), radius: c.borderTopLeftRadius, borderWidth: c.borderTopWidth, borderColor: c.borderTopColor, shadow: c.boxShadow }
          })
        }
      }, [...STATUSES])
      expect([m.theme, m.mode]).toEqual(['enso', mode])
      for (const a of m.alerts) {
        expect(a.radius, a.status).toBe('12px')
        expect(a.borderWidth, a.status).toBe('1px')
        expect(a.shadow, a.status).toMatch(/^(none|rgba\(0, 0, 0, 0\) 0px 0px 0px 0px)$/) // l'échelon none d'enso rend le mot-clé (cf. enso.theme.ts)
        // Teinte, pas aplat : le fond du statut est translucide (alpha < 0,5), le texte n'est plus blanc.
        expect(channels(a.bg)[3], `${a.status} bg ${a.bg}`).toBeLessThan(0.5)
        expect(channels(a.borderColor)[3], `${a.status} filet ${a.borderColor}`).toBeGreaterThan(0.5)
        const on = (layers: string[]): number => contrast(a.color, [...layers, a.bg].reduce(over, 'rgb(255, 255, 255)'))
        // Sur le papier de la page : les minima mesurés par le designer et par #1754.
        expect(on(a.paper), `${a.status} ${a.color} sur ${a.bg} (papier)`).toBeGreaterThanOrEqual(MIN_CONTRAST[mode])
        // Dans le panneau d'aperçu de la fiche (fond lavande translucide en dessous) : AA 4,5 au minimum.
        expect(on(a.backdrop), `${a.status} ${a.color} sur ${a.bg} (aperçu)`).toBeGreaterThanOrEqual(4.5)
        console.log(`CONTRASTE ${mode} ${a.status} papier=${on(a.paper).toFixed(2)} apercu=${on(a.backdrop).toFixed(2)}`)
      }
    })

    test('Skeleton : fond surface.overlay, variante circulaire intacte', async ({ page }) => {
      await open(page, 'skeleton', '.origam-skeleton--shape-rectangular', null)
      const m = await page.evaluate(() => {
        const h = document.documentElement
        const probe = document.createElement('i')
        probe.style.backgroundColor = 'var(--origam-color__surface---overlay)'
        document.body.append(probe)
        const overlay = getComputedStyle(probe).backgroundColor
        probe.remove()
        const c = getComputedStyle(document.querySelector('.origam-skeleton--shape-rectangular')!)
        const round = getComputedStyle(document.querySelector('.origam-skeleton--shape-circular')!)
        return { theme: h.getAttribute('data-theme'), mode: h.getAttribute('data-mode'), bg: c.backgroundColor, overlay, circularRadius: round.borderTopLeftRadius }
      })
      expect([m.theme, m.mode]).toEqual(['enso', mode])
      expect(m.bg).toBe(m.overlay)
      // La variante circulaire reste ronde : aucun rayon forcé par le thème.
      expect(m.circularRadius).not.toBe('12px')
    })

    test('EmptyState : icône en primary pour tous les presets', async ({ page }) => {
      await open(page, 'empty-state', '.origam-empty-state', '0px')
      // L'aperçu de la fiche passe par le slot par défaut (« Content », #1746) : l'icône n'est pas rendue.
      // On lit la classe `--intent-{iconColor ?? intent du preset}` que le composant émet : sans le thème,
      // chaque preset garde son intent (neutral, danger, warning, secondary). `__vueParentComponent`
      // n'existe pas dans un build de production : la lecture précédente rendait `undefined` partout.
      const m = await page.evaluate(() => {
        const h = document.documentElement
        return {
          theme: h.getAttribute('data-theme'),
          mode: h.getAttribute('data-mode'),
          intents: [...document.querySelectorAll('.origam-empty-state')].map(e => [...e.classList].find(c => c.startsWith('origam-empty-state--intent-')))
        }
      })
      expect([m.theme, m.mode]).toEqual(['enso', mode])
      expect(m.intents.length).toBeGreaterThan(0)
      expect(new Set(m.intents)).toEqual(new Set(['origam-empty-state--intent-primary']))
    })
  })
}
