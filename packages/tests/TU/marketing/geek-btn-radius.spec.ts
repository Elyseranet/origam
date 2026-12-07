/**
 * #1788 — le bouton geek vise `btn: 8px` ; sans `rounded` dans le bloc `components`
 * il retombait sur le defaut du DS (12px). Garde statique : la prop est posee sur
 * le bouton, le groupe et le toggle, et l'echelon vise vaut 8px dans les deux modes.
 * Le rayon RENDU (8px, clair et sombre) se mesure en navigateur : jsdom ne resout pas `var()`.
 */
import { describe, expect, it } from 'vitest'

import { geekDarkTheme, geekLightTheme } from '~/themes/geek.theme'

describe('geek — rayon des boutons (#1788)', () => {
    const components = geekLightTheme.components as Record<string, Record<string, unknown>>

    it.each(['origam-btn', 'origam-btn-group', 'origam-btn-toggle'])('%s porte rounded: md', (name) => {
        expect(components[name].rounded).toBe('md')
    })

    it.each([['clair', geekLightTheme], ['sombre', geekDarkTheme]])('l\'echelon md vaut 8px en %s', (_mode, theme) => {
        expect((theme.vars as { rounded: Record<string, string> }).rounded.md).toBe('8px')
    })
})
