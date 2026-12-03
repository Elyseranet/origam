/**
 * theme-builder-vars.util.spec.ts — variables du thème du Theme Builder (§6) :
 * feuilles de `vars` d'origam ↔ variables CSS dérivées, et leur retour dans
 * `vars` à l'export.
 */
import { describe, expect, it } from 'vitest'
import { origamDarkTheme, origamLightTheme } from 'origam/themes'
import { themeVarsToVars } from 'origam/utils'

import { buildThemeVars, humanizeSegment, splitThemeOverrides, themeKeyPart, themeVarSections, tokenPath } from '~/utils/theme-builder-vars.util'

const vars = buildThemeVars(origamLightTheme.vars ?? {}, origamDarkTheme.vars ?? {})

describe('buildThemeVars', () => {
    it('une ligne par feuille de vars, même variable que le DS', () => {
        const fromDs = themeVarsToVars(origamLightTheme.vars ?? {})
        expect(vars.length).toBe(Object.keys(fromDs).length)
        for (const v of vars) expect(String(fromDs[v.cssVar])).toBe(v.light)
    })

    it('libellé sémantique + défaut propre à chaque mode', () => {
        const surface = vars.find(v => v.path === 'color.surface.default')!
        expect(surface.cssVar).toBe('--origam-color__surface---default')
        expect(surface.kind).toBe('color')
        expect(surface.dark).toBe(String((origamDarkTheme.vars as any).color.surface.default))
    })

    it('sections sur deux segments', () => {
        const ids = themeVarSections(vars).map(s => s.id)
        expect(ids).toContain('color.surface')
        expect(ids).toContain('rounded')
    })
})

describe('splitThemeOverrides', () => {
    it('variable du thème → vars imbriqué ; jeton de composant → cssVars', () => {
        expect(splitThemeOverrides({
            '--origam-color__surface---default': '#000000',
            '--origam-btn---border-radius': '0px'
        }, vars)).toEqual({
            vars: { color: { surface: { default: '#000000' } } },
            cssVars: { '--origam-btn---border-radius': '0px' }
        })
    })

    it('aller-retour sans perte via themeVarsToVars', () => {
        const { vars: tree } = splitThemeOverrides({ '--origam-color__text---primary': '#123456' }, vars)
        expect(themeVarsToVars(tree!)).toEqual({ '--origam-color__text---primary': '#123456' })
    })

    it('rien à exporter → objet vide', () => {
        expect(splitThemeOverrides({}, vars)).toEqual({})
    })
})

describe('libellés des jetons (§6)', () => {
    it('une clé i18n de groupe ou de segment est du snake_case minuscule', () => {
        expect(themeKeyPart('typo.lineHeight')).toBe('typo_line_height')
        expect(themeKeyPart('bgHover')).toBe('bg_hover')
        for (const section of themeVarSections(vars)) {
            expect(themeKeyPart(section.id)).toMatch(/^[a-z0-9]+(_[a-z0-9]+)*$/)
        }
    })

    it('humanizeSegment coupe le camelCase', () => {
        expect(humanizeSegment('bgHover')).toBe('bg hover')
    })

    it('tokenPath rend le chemin lisible d\'un jeton de composant', () => {
        expect(tokenPath('--origam-btn---background-color')).toBe('btn.background-color')
        expect(tokenPath('--origam-btn--primary---background-color')).toBe('btn.primary.background-color')
        expect(tokenPath('--origam-card__overlay---bg')).toBe('card.overlay.bg')
    })
})
