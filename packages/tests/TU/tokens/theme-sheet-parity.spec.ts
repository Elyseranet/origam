import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

import { origamDarkTheme, origamLightTheme } from '@origam/themes/origam.theme'
import { resolveThemeVars, themeSelector } from '@origam/utils/Commons/apply-theme.util'

/*********************************************************
 * #615 — la feuille de tokens et le thème runtime doivent dire la MÊME chose
 *
 * @description
 * Le ticket partait d'un fait sans explication : `--origam-color__text---primary`
 * résolvait `#0a0a0a` alors que toutes ses déclarations dans le CSS servi
 * pointaient `neutral-900` (`#171717`).
 *
 * La déclaration gagnante n'est pas dans une feuille : c'est
 * `origamLightTheme.vars.color.text.primary` (`src/themes/origam.theme.ts`),
 * que `createOrigam()` sérialise via `applyThemes()` → `themeToCss()` en un
 * bloc `:root { … }` **injecté dans `<head>` à l'install**, donc APRÈS les
 * feuilles importées. Même spécificité (0,1,0) → l'ordre source tranche →
 * le bloc runtime gagne.
 *
 * @description
 * Conséquence visible, mesurée en Chromium avant correction : le même thème
 * « light » peignait DEUX couleurs — `#0a0a0a` à la racine (bloc runtime) et
 * `#171717` dans un sous-arbre `<OrigamThemeProvider theme="light">`, où le
 * sélecteur `[data-theme="light"]` de la feuille matche alors que `:root` ne
 * matche plus. Ce n'était donc pas qu'un écart de documentation.
 *
 * @description
 * Ce garde relie les deux sources, sans `getComputedStyle` : sous jsdom il ne
 * résout jamais `var()` et fabrique `16px`, il mesurerait autre chose. On
 * résout les chaînes `var()` à la lecture du texte des feuilles, exactement
 * comme le fait `story-const-px-labels.spec.ts`.
 *
 * @description
 * Le SENS de l'alignement n'est pas un goût. Contraste WCAG mesuré en
 * Chromium, thème clair, pleine opacité, alpha composité sur
 * `surface.default` — colonne gauche = ce qui rend aujourd'hui (bloc
 * runtime), colonne droite = ce que rendraient les feuilles seules :
 *
 *     text.primary / surface.default   19.80   |   17.93   (avant #615)
 *     secondary                        16.44   |   12.13
 *     info                              5.17 AA|    3.12
 *     success                           3.30   |    2.78
 *     warning                           3.19   |    2.37
 *     primary                           5.70 AA|    5.70 AA
 *     danger                            4.83 AA|    4.83 AA
 *     ghost                             5.70 AA|    5.70 AA
 *
 * Aligner le thème sur les feuilles dégraderait donc 5 paires sur 8, la
 * porte a11y bloquant désormais sur `serious`. L'inverse est neutre au
 * rendu pour toute app qui appelle `createOrigam()`.
 *
 * @description
 * ⚠️ TABLEAU CI-DESSUS PÉRIMÉ SUR TROIS LIGNES depuis #789. Aucune des deux
 * colonnes ne tenait AA pour `success` (3.30 / 2.78) ni `warning`
 * (3.19 / 2.37) : le bon sens n'était NI l'un NI l'autre, mais une troisième
 * valeur. Les deux sources portent désormais la MÊME, conforme dans les deux
 * cas — `success` 5.02, `warning` 5.02, `info` 5.17 des deux côtés. Six noms
 * ont donc quitté `DIVERGENCES_CONNUES` ci-dessous, dans le sens A que #793
 * recommande (la feuille suit le thème). Mesures et témoins :
 * `packages/tests/e2e/token-intent-contrast.spec.ts`.
 *
 * @description
 * ⛔ `ghost` mesure **5.70**, pas 3.69 comme l'annonce #789. Sa couleur de
 * fond est `rgba(0, 0, 0, 0)` : une sonde qui lit ce fond sans le composer
 * sur la surface de page le prend pour du NOIR OPAQUE et fabrique un ratio
 * faux. Ma propre première sonde est tombée dans le piège et rendait 3.69 —
 * le même chiffre que #789, ce qui suggère la même cause. Composer l'alpha
 * avant de mesurer est obligatoire sur toute intention dont le fond est
 * translucide.
 *
 ********************************************************/

const __dirname = dirname(fileURLToPath(import.meta.url))
const TOKENS_DIR = resolve(__dirname, '../../../ds/src/assets/css/tokens')

/** Retire les commentaires CSS avant toute analyse. */
const stripComments = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '')

/** `--origam-x: v;` → { '--origam-x': 'v' } sur le texte fourni. */
function declarations (css: string): Record<string, string> {
    const out: Record<string, string> = {}
    for (const m of stripComments(css).matchAll(/(--origam-[A-Za-z0-9_-]+)\s*:\s*([^;}]+)[;}]/g)) {
        out[m[1]] = m[2].trim()
    }
    return out
}

const PRIMITIVE = declarations(readFileSync(`${TOKENS_DIR}/primitive.css`, 'utf-8'))
const LIGHT = declarations(readFileSync(`${TOKENS_DIR}/light.css`, 'utf-8'))
const DARK = declarations(readFileSync(`${TOKENS_DIR}/dark.css`, 'utf-8'))

/** Résout `var(--a, repli)` jusqu'à une valeur littérale, dans le palier donné. */
function resolveIn (scope: Record<string, string>, expr: string, depth = 0): string {
    if (depth > 12) return expr
    const m = /^var\(\s*(--[A-Za-z0-9_-]+)\s*(?:,\s*([^)]*))?\)$/.exec(expr.trim())
    if (!m) return expr.trim()
    const declared = scope[m[1]] ?? PRIMITIVE[m[1]]
    if (declared !== undefined) return resolveIn(scope, declared, depth + 1)
    if (m[2] !== undefined) return resolveIn(scope, m[2], depth + 1)
    return expr.trim()
}

/**
 * Normalise pour comparer. `String(v)` n'est pas décoratif : un `TSemanticLeaf`
 * peut être un NOMBRE (`font.weight.regular: 400`, `lineHeight.normal: 1.5`),
 * et un `.toLowerCase()` direct jette dessus.
 */
const norm = (v: string | number) => String(v).toLowerCase().replace(/\s+/g, ' ').trim()

/*********************************************************
 * DIVERGENCES_CONNUES — ce qui reste après #793 (le thème fait foi)
 *
 * @description
 * Ces valeurs du thème n'ont PAS été versées dans les feuilles : chacune
 * fait passer une paire sous son seuil WCAG pour une page sans
 * `createOrigam()` (alpha composé, Chromium, 2026-12-24). En attente d'un
 * arbitrage du propriétaire ; la liste ne doit que rétrécir.
 *
 *     border---default / subtle   2.31 → 1.19 / 1.36 → 1.09 sur surface.default
 *     border---strong             9.51 → 1.45 (seuil 3:1)
 *     action--primary---bgSubtle  fgSubtle dessus, sur sunken : 5.17 → 4.04
 *     action--ghost---bgHover     ghost.fg dessus, sur sunken : 5.29 → 3.99
 ********************************************************/
const DIVERGENCES_CONNUES = {
    light: new Set([
        '--origam-color__border---default',
        '--origam-color__border---subtle',
        '--origam-color__border---strong',
        '--origam-color__action--primary---bgSubtle',
        '--origam-color__action--ghost---bgHover'
    ]),
    dark: new Set([
        '--origam-color__action--primary---bgSubtle',
        '--origam-color__action--ghost---bgHover'
    ])
}

/*********************************************************
 * En sombre, la page qui appelle `createOrigam()` voit le thème clair (`:root`)
 * recouvert par le thème sombre : un nom que seul le clair pose vaut donc sa
 * valeur claire, sauf si `dark.css` le redéclare.
 ********************************************************/
const MODES = [
    { mode: 'light' as const, sheet: LIGHT, theme: resolveThemeVars(origamLightTheme) },
    { mode: 'dark' as const, sheet: DARK, theme: { ...resolveThemeVars(origamLightTheme), ...resolveThemeVars(origamDarkTheme) } }
]

/** `primitive.css` compte : le thème pose aussi des noms du palier primitif. */
const declared = (sheet: Record<string, string>, name: string) => sheet[name] ?? LIGHT[name] ?? PRIMITIVE[name]

const diverging = (sheet: Record<string, string>, theme: Record<string, string | number>) =>
    Object.keys(theme).filter((name) => {
        const value = declared(sheet, name)
        return value === undefined || norm(resolveIn(sheet, value)) !== norm(theme[name])
    })

describe('#615 — le thème runtime racine et les feuilles de tokens', () => {
    it('le thème light est bien injecté à `:root` (contrôle positif du harnais)', () => {
        // Sans `name` ni `mode`, le bloc cible `:root` — donc il entre en
        // concurrence directe avec `:root, [data-theme="light"]` de light.css,
        // à spécificité égale. C'est toute la mécanique du défaut.
        expect(themeSelector(origamLightTheme)).toBe(':root')
        // #1102 : le dark racine est ancré sur `html` (0,2,1) pour battre la feuille.
        expect(themeSelector(origamDarkTheme)).toBe('html[data-mode="dark"]:not([data-theme="light"]), [data-mode="dark"]:not([data-theme]):not([data-theme="light"])')

        // …et le harnais lit bien les feuilles.
        expect(Object.keys(PRIMITIVE).length).toBeGreaterThan(100)
        expect(resolveIn(LIGHT, 'var(--origam-color__neutral---900)')).toBe('#171717')
        expect(resolveIn(LIGHT, 'var(--origam-color__neutral---950)')).toBe('#0a0a0a')
    })

    it('#615 — `color__text---primary` dit la même chose des deux côtés, en light comme en dark', () => {
        const light = resolveThemeVars(origamLightTheme)['--origam-color__text---primary']
        const dark = resolveThemeVars(origamDarkTheme)['--origam-color__text---primary']

        expect(norm(light)).toBe(norm(resolveIn(LIGHT, LIGHT['--origam-color__text---primary'])))
        expect(norm(dark)).toBe(norm(resolveIn(DARK, DARK['--origam-color__text---primary'])))

        // Et la valeur elle-même, pour que le ticket reste lisible dans dix ans.
        // #1514 — encre du brand kit A1 (etait #0a0a0a).
        expect(norm(light)).toBe('#1b1127')
        expect(norm(dark)).toBe('#fafafa')
    })

    it.each(MODES)('$mode : la feuille suit le thème, hors divergences connues', ({ mode, sheet, theme }) => {
        // Égalité stricte : une divergence nouvelle ET une entrée périmée rougissent.
        expect(diverging(sheet, theme).sort()).toEqual([...DIVERGENCES_CONNUES[mode]].sort())
    })
})
