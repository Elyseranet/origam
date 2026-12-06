import type { Page } from '@playwright/test'

/*********************************************************
 * Contraste WCAG mesure EN NAVIGATEUR (#1758 / #970)
 *
 * @description
 * Jamais jsdom : `getComputedStyle` n'y resout pas `var()` (CLAUDE.md #398).
 * La page du banc est transparente — la « page » de reference est la surface
 * `--origam-color__surface---default` resolue, et l'alpha / l'opacite sont
 * composes sur elle (un voile `color-mix(... transparent)` ne se mesure pas autrement).
 *
 * `setMode` pose `data-mode` ET `data-theme` : le banc est epingle en clair, les
 * feuilles repondent a `data-theme`. On attend > 200 ms (transition du `body`).
 ********************************************************/

export type TMode = 'light' | 'dark'

export async function setMode (page: Page, mode: TMode): Promise<void> {
    await page.evaluate((m) => {
        document.documentElement.dataset.mode = m
        document.documentElement.dataset.theme = m
    }, mode)
    await page.waitForTimeout(500)
}

/** Source evaluee dans la page : `P.surface`, `P.eff(el, prop)`, `P.cr(a, b)`, `P.rgba(css)`. */
const PROBE = `(() => {
  const cx = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true })
  const rgba = (c) => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255] }
  const over = (f, b) => f.slice(0, 3).map((v, i) => v * f[3] + b[i] * (1 - f[3]))
  const L = (c) => { const k = c.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }); return 0.2126 * k[0] + 0.7152 * k[1] + 0.0722 * k[2] }
  const cr = (a, b) => { const [x, y] = [L(a), L(b)].sort((p, q) => q - p); return Math.round(((x + 0.05) / (y + 0.05)) * 100) / 100 }
  const pd = document.createElement('div'); pd.style.background = 'var(--origam-color__surface---default)'; document.body.appendChild(pd)
  const surface = rgba(getComputedStyle(pd).backgroundColor).slice(0, 3); pd.remove()
  const eff = (el, prop) => { const c = rgba(getComputedStyle(el)[prop]); let o = 1; for (let e = el; e; e = e.parentElement) o *= +getComputedStyle(e).opacity; c[3] *= o; return over(c, surface) }
  return { rgba, over, cr, surface, eff }
})()`

/** Evalue `body` (une expression qui recoit `P` et rend une valeur JSON) dans la page. */
export function measure<T> (page: Page, body: string): Promise<T> {
    return page.evaluate(`(() => { const P = ${PROBE}; return (${body})(P) })()`) as Promise<T>
}
