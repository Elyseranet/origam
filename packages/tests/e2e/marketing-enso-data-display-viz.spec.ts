/**
 * Thème enso — familles Data Display et Data Visualization (#1649, lot C)
 *
 * Mesure, sur les aperçus `/components/<slug>`, le rendu CALCULÉ des composants
 * du thème `enso` en clair et en sombre. Les valeurs attendues sont lues sur le
 * document lui-même (un `var(--token)` résolu dans la page), jamais recopiées en
 * dur : un token qui change de valeur ne casse pas la spec, un thème qui cesse de
 * poser la prop la casse. `data-theme` et `data-mode` sont relus dans le même
 * `evaluate` que la valeur mesurée.
 */
import { expect, test, type Page } from '@playwright/test'

const BASE_URL = process.env.MARKETING_BASE_URL ?? 'http://localhost:3000'

const TOKEN = {
  raised: '--origam-color__surface---raised',
  overlay: '--origam-color__surface---overlay',
  hairline: '--origam-color__border---subtle',
  border: '--origam-color__border---default',
  primaryFgSubtle: '--origam-color__action--primary---fgSubtle'
} as const

// Familles rendues SEULES par leur fiche : chacune lit sa propre clé de thème.
const CHART_SLUGS = [
  'chart-bullet', 'chart-box-plot', 'chart-candlestick', 'chart-cartesian', 'chart-gauge', 'chart-heatmap',
  'chart-honeycomb', 'chart-map', 'chart-pareto', 'chart-pictorial', 'chart-polar', 'chart-polar-bar'
] as const

// L'instance de l'aperçu, pas un homonyme du chrome ou de la documentation (un chip de filtre, une table de la fiche).
const STAGE = ':is([data-cy="component-preview-stage"], [data-cy="playground-preview-stage"])'

const MEASURE = `
  const probe = (prop, token) => {
    const el = document.createElement('div')
    el.style.setProperty(prop, 'var(' + token + ')')
    document.body.appendChild(el)
    const v = getComputedStyle(el).getPropertyValue(prop)
    el.remove()
    return v
  }
  // color-mix() se résout en color(srgb r g b) à composantes 0..1 : on les ramène sur 0..255 comme rgb().
  const nums = (s) => { const v = (s.match(/[\\d.]+/g) || []).map(Number); return s.startsWith('color(srgb') ? v.map((x, i) => i < 3 ? x * 255 : x) : v }
  const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b) }
  const ratio = (a, b) => { const la = lum(a), lb = lum(b); return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05) }
  const effectiveBg = (el) => {
    const layers = []
    for (let n = el; n; n = n.parentElement) {
      const raw = getComputedStyle(n).backgroundColor
      if (raw.startsWith('color(')) continue
      const c = nums(raw)
      if (c.length && (c.length < 4 || c[3] > 0)) { layers.push(c); if (c.length < 4 || c[3] >= 1) break }
    }
    let base = [255, 255, 255]
    for (const c of layers.reverse()) { const a = c.length < 4 ? 1 : c[3]; base = [0, 1, 2].map((i) => c[i] * a + base[i] * (1 - a)) }
    return base
  }
  const html = document.documentElement
  const where = { theme: html.dataset.theme, mode: html.dataset.mode }
`

async function open(page: Page, slug: string, ready: string) {
  await page.goto(`${BASE_URL}/components/${slug}`, { waitUntil: 'domcontentloaded' })
  await page.locator(ready).first().waitFor({ state: 'visible', timeout: 90_000 })
  await page.waitForTimeout(600) // transition de fond de l'instance
}

for (const mode of ['light', 'dark'] as const) {
  test.describe(`enso — Data Display / Data Visualization — ${mode}`, () => {
    test.use({ viewport: { width: 1280, height: 900 }, colorScheme: mode })
    test.setTimeout(150_000)

    test.beforeEach(async ({ context }) => {
      await context.addCookies([{ name: 'origam-mode', value: mode, url: BASE_URL }])
    })

    test('Avatar : fond overlay, texte primary fgSubtle, AA', async ({ page }) => {
      await open(page, 'avatar', `${STAGE} .origam-avatar`)
      const r = await page.evaluate(`(() => { ${MEASURE}
        const el = document.querySelector('${STAGE} .origam-avatar:not([class*="origam--bg-"])')
        const cs = getComputedStyle(el)
        return { ...where, bg: cs.backgroundColor, color: cs.color,
          overlay: probe('background-color', '${TOKEN.overlay}'), fgSubtle: probe('color', '${TOKEN.primaryFgSubtle}'),
          ratio: ratio(nums(cs.color).slice(0, 3), nums(cs.backgroundColor).slice(0, 3)) } })()`) as Record<string, any>
      expect(r).toMatchObject({ theme: 'enso', mode })
      expect(r.bg).toBe(r.overlay)
      expect(r.color).toBe(r.fgSubtle)
      expect(r.ratio).toBeGreaterThanOrEqual(4.5)
    })

    test('Chip : filet border.default, texte AA', async ({ page }) => {
      await open(page, 'chip', `${STAGE} .origam-chip`)
      const r = await page.evaluate(`(() => { ${MEASURE}
        const el = document.querySelector('${STAGE} .origam-chip')
        const cs = getComputedStyle(el)
        return { ...where, width: cs.borderTopWidth, border: cs.borderTopColor, expected: probe('border-color', '${TOKEN.border}'),
          ratio: ratio(nums(cs.color).slice(0, 3), effectiveBg(el)) } })()`) as Record<string, any>
      expect(r).toMatchObject({ theme: 'enso', mode, width: '1px' })
      expect(r.border).toBe(r.expected)
      expect(r.ratio).toBeGreaterThanOrEqual(4.5)
    })

    for (const [slug, root, raised] of [
      ['calendar', '.origam-calendar', false],
      ['code-group', '.origam-code-group', false],
      ['data-list', '.origam-data-list', false],
      ['data-table', '.origam-table', false]
    ] as const) {
      test(`${slug} : surface en flux, rayon 12px, filet border.subtle, sans ombre`, async ({ page }) => {
        await open(page, slug, `${STAGE} ${root}`)
        const r = await page.evaluate(`(() => { ${MEASURE}
          const el = document.querySelector('${STAGE} ${root}')
          const cs = getComputedStyle(el)
          return { ...where, radius: cs.borderTopLeftRadius, width: cs.borderTopWidth, border: cs.borderTopColor,
            hairline: probe('border-color', '${TOKEN.hairline}'), bg: cs.backgroundColor, raised: probe('background-color', '${TOKEN.raised}'),
            shadow: cs.boxShadow } })()`) as Record<string, any>
        expect(r).toMatchObject({ theme: 'enso', mode, radius: '12px', width: '1px' })
        expect(r.border).toBe(r.hairline)
        if (raised) expect(r.bg).toBe(r.raised)
        expect(r.shadow === 'none' || /0px 0px 0px 0px/.test(r.shadow) || /rgba\(0, 0, 0, 0\)/.test(r.shadow)).toBe(true)
      })
    }

    test('Carousel : rayon 12px, sans ombre', async ({ page }) => {
      await open(page, 'carousel', `${STAGE} .origam-carousel`)
      const r = await page.evaluate(`(() => { ${MEASURE}
        const cs = getComputedStyle(document.querySelector('${STAGE} .origam-carousel'))
        return { ...where, radius: cs.borderTopLeftRadius, shadow: cs.boxShadow } })()`) as Record<string, any>
      expect(r).toMatchObject({ theme: 'enso', mode, radius: '12px' })
      expect(r.shadow === 'none' || /rgba\(0, 0, 0, 0\)/.test(r.shadow)).toBe(true)
    })

    test('Treeview : color primary, fond transparent, texte AA', async ({ page }) => {
      await open(page, 'treeview', `${STAGE} .origam-treeview`)
      const r = await page.evaluate(`(() => { ${MEASURE}
        const el = document.querySelector('${STAGE} .origam-treeview')
        const cs = getComputedStyle(el)
        return { ...where, cls: el.className, bg: cs.backgroundColor, ratio: ratio(nums(cs.color).slice(0, 3), effectiveBg(el)) } })()`) as Record<string, any>
      expect(r).toMatchObject({ theme: 'enso', mode, bg: 'rgba(0, 0, 0, 0)' })
      expect(r.cls).toContain('origam--color-primary')
      expect(r.ratio).toBeGreaterThanOrEqual(4.5)
    })

    for (const slug of CHART_SLUGS) {
      test(`${slug} : surface à plat, fond surface.raised, rayon 12px, sans ombre`, async ({ page }) => {
        await open(page, slug, `${STAGE} .origam-${slug}`)
        const r = await page.evaluate(`(() => { ${MEASURE}
          const cs = getComputedStyle(document.querySelector('${STAGE} .origam-${slug}'))
          return { ...where, radius: cs.borderTopLeftRadius, bg: cs.backgroundColor, raised: probe('background-color', '${TOKEN.raised}'), shadow: cs.boxShadow } })()`) as Record<string, any>
        expect(r).toMatchObject({ theme: 'enso', mode, radius: '12px' })
        expect(r.bg).toBe(r.raised)
        expect(r.shadow === 'none' || /rgba\(0, 0, 0, 0\)/.test(r.shadow)).toBe(true)
      })
    }

    test('Chart : les séries par défaut se distinguent du fond (graphique >= 3:1)', async ({ page }) => {
      await open(page, 'chart-cartesian', `${STAGE} .origam-chart__path`)
      const r = await page.evaluate(`(() => { ${MEASURE}
        const root = document.querySelector('${STAGE} .origam-chart-cartesian')
        const bg = effectiveBg(root)
        const strokes = [...root.querySelectorAll('.origam-chart__path')].map((p) => getComputedStyle(p).stroke)
        return { ...where, strokes, ratios: strokes.map((s) => ratio(nums(s).slice(0, 3), bg)) } })()`) as Record<string, any>
      expect(r).toMatchObject({ theme: 'enso', mode })
      expect(r.strokes.length).toBeGreaterThanOrEqual(2)
      for (const ratio of r.ratios) expect(ratio).toBeGreaterThanOrEqual(3)
    })
  })
}
