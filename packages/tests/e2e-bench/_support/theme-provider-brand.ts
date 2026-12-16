import type { IOrigamTheme } from 'origam/interfaces'
import { activeDefaultsFor } from 'origam'
import { themeToCss } from 'origam/utils'
import { origamTheme } from 'origam/themes'

/*********************************************************
 * #1910 — a brand registered the way `createOrigam` registers it
 *
 * @description
 * Two named themes, one per mode. The CSS is the REAL runtime output
 * (`themeToCss`), so the selectors are the ones a consumer gets. The bench's
 * own `createOrigam` registers only `origamTheme`, so the fixture provides
 * `BRAND_DEFAULTS` under `ORIGAM_THEME_DEFAULTS_KEY`, built on the same
 * `activeDefaultsFor` the plugin calls, over the same install list (baseline first).
 ********************************************************/
export const BRAND_NAME = 'brand-1910'

const BRAND_THEMES: IOrigamTheme[] = [
    {
        name: BRAND_NAME,
        mode: 'light',
        cssVars: { '--origam-btn---background-color': 'rgb(200, 220, 240)', '--origam-btn---border-radius': '3px' },
        components: { 'origam-btn': { variant: 'flat', size: 'x-small' } }
    },
    {
        name: BRAND_NAME,
        mode: 'dark',
        cssVars: { '--origam-btn---background-color': 'rgb(10, 60, 30)', '--origam-btn---border-radius': '10px' },
        components: { 'origam-btn': { variant: 'flat', size: 'large' } }
    }
]

export const BRAND_CSS = BRAND_THEMES.map(themeToCss).join('\n')

export const BRAND_DEFAULTS = (brand: string, mode?: 'light' | 'dark') => activeDefaultsFor([origamTheme, ...BRAND_THEMES], brand, mode)
