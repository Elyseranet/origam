/**
 * Palette pastel des graphiques du thème enso (#1649) — séries, camembert, heatmap, clair et sombre.
 *
 * Contrat : chaque série est la pastille pastel du site mêlée à l'encre du mode (`color-mix` dans `_shared.css`),
 * posée par `components['origam-chart*'].colorScheme` du thème ; la heatmap prend sa rampe lavande par `colorRange`.
 * Les 8 jetons `--origam-color__chart---n` doivent peindre les valeurs validées par le propriétaire et tenir 3:1
 * contre `surface.raised`. `data-theme` et `data-mode` sont relus DANS le même `evaluate` que les valeurs.
 */
import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

const BASE_URL = process.env.MARKETING_BASE_URL ?? 'http://localhost:3000'

const SERIES = {
  light: ['#8d7be0', '#aa5e81', '#b97f51', '#455680', '#4d6049', '#7666bb', '#9b6a49', '#cf7299'],
  dark: ['#a89be7', '#edc6d6', '#e09a5c', '#a7c1e6', '#c9dcc0', '#8d7be0', '#e9bc93', '#d9779f']
} as const
const HEAT = { light: ['#ece4ff', '#544683'], dark: ['#2f2545', '#cec7f0'] } as const

/** Les 8 jetons + la rampe, résolus par le navigateur, avec le mode relu dans le même `evaluate`. */
async function readTokens (page: Page) {
  return page.evaluate(() => {
    const h = document.documentElement
    const probe = document.createElement('i')
    document.body.appendChild(probe)
    const hex = (expr: string, prop: 'color' | 'backgroundColor' = 'color'): string => {
      probe.style.color = ''
      probe.style.backgroundColor = ''
      probe.style[prop] = expr
      const m = getComputedStyle(probe)[prop].match(/color\(srgb ([^)]+)\)|rgba?\(([^)]+)\)/)!
      const v = m[1]
        ? m[1].split(/[\s/]+/).slice(0, 3).map(x => Math.round(Number(x) * 255))
        : m[2].split(/[\s,/]+/).slice(0, 3).map(Number)
      return '#' + v.map(x => x.toString(16).padStart(2, '0')).join('')
    }
    const out = {
      theme: h.getAttribute('data-theme'),
      mode: h.getAttribute('data-mode'),
      series: Array.from({ length: 8 }, (_, i) => hex(`var(--origam-color__chart---${ i + 1 })`)),
      heat: [hex('var(--origam-color__chart---heat-start)'), hex('var(--origam-color__chart---heat-end)')],
      raised: hex('var(--origam-color__surface---raised)', 'backgroundColor')
    }
    probe.remove()
    return out
  })
}

/** Couleurs de remplissage et de trait peintes par les SVG d'un graphique (hex), lues dans le navigateur. */
async function paintedColors (page: Page, scope: string): Promise<string[]> {
  return page.evaluate((sel) => {
    const seen = new Set<string>()
    for (const e of document.querySelectorAll(`${ sel } svg *`)) {
      const cs = getComputedStyle(e)
      for (const v of [cs.fill, cs.stroke]) {
        const m = v.match(/color\(srgb ([^)]+)\)|rgba?\(([^)]+)\)/)
        if (!m) continue
        const c = m[1] ? m[1].split(/[\s/]+/).slice(0, 3).map(x => Math.round(Number(x) * 255)) : m[2].split(/[\s,/]+/).slice(0, 3).map(Number)
        seen.add('#' + c.map(x => x.toString(16).padStart(2, '0')).join(''))
      }
    }
    return [...seen]
  }, scope)
}

function luminance (hex: string): number {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: string, b: string): number => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

async function open (page: Page, slug: string): Promise<void> {
  await page.goto(`${ BASE_URL }/components/${ slug }`, { waitUntil: 'load', timeout: 180_000 })
  await page.waitForSelector('[data-cy="component-playground"] svg', { state: 'attached', timeout: 120_000 })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(2500) // l'animation d'entrée du graphique
}

for (const mode of ['light', 'dark'] as const) {
  test.describe(`palette des graphiques enso — ${ mode }`, () => {
    test.use({ viewport: { width: 1440, height: 900 }, colorScheme: mode })
    test.setTimeout(180_000) // première visite d'une fiche : compilation à froid du serveur de dev

    test.beforeEach(async ({ context }) => {
      await context.addCookies([{ name: 'origam-mode', value: mode, url: BASE_URL }])
    })

    test('les 8 jetons de série et la rampe de la heatmap valent les couleurs validées, à 3:1 sur surface.raised', async ({ page }) => {
      await open(page, 'chart-cartesian')
      const t = await readTokens(page)
      expect([t.theme, t.mode]).toEqual(['enso', mode])
      expect(t.series).toEqual(SERIES[mode])
      expect(t.heat).toEqual(HEAT[mode])
      for (const c of t.series) expect(contrast(c, t.raised), `${ c } sur ${ t.raised }`).toBeGreaterThanOrEqual(3)
    })

    test('cartésien : la ligne puis les barres peignent les premières séries de la palette', async ({ page }) => {
      await open(page, 'chart-cartesian')
      const line = await paintedColors(page, '[data-cy="component-playground"]')
      expect(line).toEqual(expect.arrayContaining(SERIES[mode].slice(0, 2)))

      await page.locator('[data-cy="playground-control-input-type"]').click()
      await page.getByRole('option', { name: 'bar', exact: true }).first().click()
      await expect(page.locator('[data-cy="component-playground"] .origam-chart-cartesian--bar')).toBeVisible()
      await expect.poll(() => paintedColors(page, '[data-cy="component-playground"]')).toEqual(expect.arrayContaining(SERIES[mode].slice(0, 2)))
      const bars = await page.evaluate(() => [...new Set([...document.querySelectorAll('[data-cy="component-playground"] svg rect')].map(e => getComputedStyle(e).fill))])
      const painted = await paintedColors(page, '[data-cy="component-playground"]')
      expect(bars.length).toBeGreaterThan(0)
      expect(painted).toEqual(expect.arrayContaining(SERIES[mode].slice(0, 2)))
    })

    test('camembert : les quatre parts reprennent les quatre premières séries', async ({ page }) => {
      await open(page, 'chart-polar')
      expect(await paintedColors(page, '[data-cy="component-playground"]')).toEqual(expect.arrayContaining(SERIES[mode].slice(0, 4)))
    })

    test('heatmap : la rampe va du début à la fin lavande', async ({ page }) => {
      await open(page, 'chart-heatmap')
      expect(await paintedColors(page, '[data-cy="component-playground"]')).toEqual(expect.arrayContaining([...HEAT[mode]]))
    })
  })
}
