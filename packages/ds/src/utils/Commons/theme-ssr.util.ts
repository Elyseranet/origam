import type { IOrigamTheme, IRenderThemeCssOptions } from '../../interfaces/Commons/theme.interface'
import { themeToCss, themeToUnpinnedCss } from './apply-theme.util'

/*********************************************************
 * renderThemeCss
 *
 * @description
 * Server-side theme CSS for one page, limited to the active brand
 * and mode, to put in `<head>` and avoid a flash.
 *
 * @param themes Installed themes.
 * @param options Active `theme` and `mode`.
 * @returns CSS text.
 *
 * @remarks
 * Same selection as the Nuxt server plugin. Unpinned mode: mode-agnostic
 * blocks, then light, then dark, the last two under `prefers-color-scheme`
 * so dark wins.
 ********************************************************/
export function renderThemeCss (themes: readonly IOrigamTheme[], options: IRenderThemeCssOptions = {}): string {
    const brand = options.theme && options.theme !== 'auto' ? options.theme : ''
    const pinned = options.mode === 'light' || options.mode === 'dark' ? options.mode : null

    const active = themes.filter((theme) => {
        const brandMatches = brand ? theme.name === brand : !theme.name
        const modeMatches = !pinned || theme.mode === undefined || theme.mode === 'auto' || theme.mode === pinned
        return brandMatches && modeMatches
    })

    if (pinned) {
        return active.map(themeToCss).join('\n')
    }

    return [
        ...active.filter(t => t.mode !== 'light' && t.mode !== 'dark').map(themeToCss),
        ...active.filter(t => t.mode === 'light').map(themeToUnpinnedCss),
        ...active.filter(t => t.mode === 'dark').map(themeToUnpinnedCss)
    ].join('\n')
}
