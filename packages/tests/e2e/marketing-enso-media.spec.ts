/**
 * Famille Media du thème enso (#1649, lot F) — rendu thémé des fiches /components/video et /components/audio.
 *
 * Contrat : le lecteur vidéo et le lecteur audio sont des surfaces du flux — à plat (aucune ombre), rayon 12 px,
 * filet 1px `border.subtle` ; le lecteur audio peint `surface.raised`, le lecteur vidéo reste noir (c'est un média).
 * Mesuré en clair et en sombre : `data-theme` et `data-mode` sont relus DANS le même `evaluate` que la valeur, pour
 * ne jamais confondre un mode avec l'autre. Le texte du lecteur audio doit tenir le contraste AA (4,5:1).
 */
import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

const BASE_URL = process.env.MARKETING_BASE_URL ?? 'http://localhost:3000'

const HAIRLINE = { light: 'rgba(0, 0, 0, 0.04)', dark: 'rgb(54, 46, 65)' } as const
const RAISED = { light: 'rgb(255, 250, 247)', dark: 'rgb(36, 27, 48)' } as const
// l'échelon none d'enso rend le mot-clé (cf. enso.theme.ts) ; l'ombre nulle transparente reste admise : aucune ne peint
const NO_SHADOW = /^(none|rgba\(0, 0, 0, 0\) 0px 0px 0px 0px)$/

interface IMeasure { theme: string | null, mode: string | null, bg: string, color: string, radius: string, borderWidth: string, borderColor: string, shadow: string }

async function measure (page: Page, slug: string, root: string, mode: 'light' | 'dark'): Promise<IMeasure> {
  await page.goto(`${BASE_URL}/components/${slug}`, { waitUntil: 'load', timeout: 180_000 })
  await page.waitForSelector(root, { state: 'attached', timeout: 120_000 })
  await page.evaluate(() => document.fonts.ready)
  // Le SCSS des SFC est injecté après `load` en dev : on attend que le rayon thémé soit peint.
  await page.waitForFunction(sel => getComputedStyle(document.querySelector(sel)!).borderTopLeftRadius === '12px', root, { timeout: 60_000 })
  return page.evaluate((sel) => {
    const h = document.documentElement
    const c = getComputedStyle(document.querySelector(sel)!)
    return { theme: h.getAttribute('data-theme'), mode: h.getAttribute('data-mode'), bg: c.backgroundColor, color: c.color, radius: c.borderTopLeftRadius, borderWidth: c.borderTopWidth, borderColor: c.borderTopColor, shadow: c.boxShadow }
  }, root)
}

function luminance (rgb: string): number {
  const [r, g, b] = (rgb.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number).map(v => v / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast (a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

for (const mode of ['light', 'dark'] as const) {
  test.describe(`media enso — ${mode}`, () => {
    test.use({ viewport: { width: 1440, height: 900 }, colorScheme: mode })
    // Première visite d'une fiche sur le serveur de dev : compilation à froid, plus longue que les 30 s par défaut.
    test.setTimeout(180_000)

    test.beforeEach(async ({ context }) => {
      await context.addCookies([{ name: 'origam-mode', value: mode, url: BASE_URL }])
    })

    test('le lecteur vidéo est une surface à plat : rayon 12 px, filet subtil, sans ombre, fond noir', async ({ page }) => {
      const m = await measure(page, 'video', '.origam-video', mode)
      expect([m.theme, m.mode]).toEqual(['enso', mode])
      expect(m.radius).toBe('12px')
      expect(m.borderWidth).toBe('1px')
      expect(m.borderColor).toBe(HAIRLINE[mode])
      expect(m.shadow).toMatch(NO_SHADOW)
      expect(m.bg).toBe('rgb(0, 0, 0)')
    })

    test('le lecteur audio est une surface du flux : fond raised, filet subtil, sans ombre, texte AA', async ({ page }) => {
      const m = await measure(page, 'audio', '.origam-audio', mode)
      expect([m.theme, m.mode]).toEqual(['enso', mode])
      expect(m.radius).toBe('12px')
      expect(m.borderWidth).toBe('1px')
      expect(m.borderColor).toBe(HAIRLINE[mode])
      expect(m.shadow).toMatch(NO_SHADOW)
      expect(m.bg).toBe(RAISED[mode])
      expect(contrast(m.color, m.bg)).toBeGreaterThanOrEqual(4.5)
    })
  })
}
