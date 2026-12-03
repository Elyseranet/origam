// Thème « enso » — rendu par défaut du site (#1649). `origam.theme.ts` reste la copie
// neutre du DS (marque de référence du Theme Builder) et n'est pas touché.
// PROPS D'ABORD : `global` reste VIDE (une prop de thème sort en inline et écrase les
// imbriqués, #1523) ; les cssVars ne portent que ce qu'aucune prop n'exprime.
import type { IOrigamTheme } from 'origam/interfaces'
import { origamDarkTheme as baseDark, origamLightTheme as baseLight } from '../../../ds/src/themes/origam.theme'

// Langage enso, d'après les cartes de la home et de /installation (mesurées) :
// papier + encre + violet, surfaces en flux SANS ombre, filet 1px border.subtle,
// rayon 12px (lg) partout dans le flux, ombre réservée aux surfaces flottantes.
const HAIRLINE = 'var(--origam-color__border---subtle)'
const RAISED = 'var(--origam-color__surface---raised)'
const PAPER_SURFACE = { rounded: 'lg', border: true, borderColor: HAIRLINE, elevation: 'none' }

// Alert, direction C : props seules, aucun contournement par `style`.
const ALERT_C = { rounded: 'lg', elevation: 0, fontSize: 'lg', fontWeight: 'semibold' }

// Graphiques (#1649) : huit séries tirées des pastels du site (jetons déclarés dans `_shared.css`).
// `colorScheme` est la prop de palette de IChartBaseProps ; la heatmap a sa rampe `colorRange`.
// Jetons nommés plutôt que `color-mix()` en ligne : `resolveColor` refuse le mélange direct (#1766).
const CHART_SERIES = Array.from({ length: 8 }, (_, i) => `var(--origam-color__chart---${ i + 1 })`)
const CHART_HEAT = ['var(--origam-color__chart---heat-start)', 'var(--origam-color__chart---heat-end)']
const CHART = { colorScheme: CHART_SERIES }
// Les familles qui LISENT `colorScheme`. Bullet, Candlestick et Map le déclarent sans l'utiliser (#426 : le DS
// avertit en dev) — leurs couleurs sont sémantiques ou propres (#1766) : elles ne sont volontairement pas listées.
const CHART_KEYS = ['origam-chart', ...[
    'box-plot', 'cartesian', 'gauge', 'honeycomb', 'polar', 'pareto', 'pictorial',
    'pyramid', 'radar', 'sunburst', 'polar-bar', 'streamgraph', 'word-cloud', 'treemap', 'variwide', 'sankey'
].map(k => `origam-chart-${ k }`)]

const components = {
    // global : volontairement VIDE (#1523)
    'origam-card': { ...PAPER_SURFACE, bgColor: RAISED },
    'origam-sheet': PAPER_SURFACE,
    'origam-code': PAPER_SURFACE,
    'origam-table': PAPER_SURFACE,
    'origam-expansion-panel': { ...PAPER_SURFACE, bgColor: RAISED }, // le PANEL, pas le groupe : les props du groupe n'atteignent pas les panneaux
    'origam-toolbar': { ...PAPER_SURFACE, bgColor: RAISED },
    'origam-list': { bgColor: 'transparent' }, // sinon la liste peint le fond de page par-dessus la surface du menu / de la carte
    'origam-menu': { ...PAPER_SURFACE, bgColor: RAISED, elevation: 'lg' },
    'origam-tooltip': { bgColor: 'var(--origam-color__text---primary)', color: 'var(--origam-color__surface---default)' },
    'origam-text-field': { variant: 'outlined', rounded: 'lg' },
    'origam-select': { variant: 'outlined', rounded: 'lg' },
    'origam-textarea-field': { variant: 'outlined', rounded: 'lg' },
    'origam-number-field': { variant: 'outlined', rounded: 'lg' },
    'origam-password-field': { variant: 'outlined', rounded: 'lg' },
    'origam-progress-linear': { color: 'primary', rounded: true },
    'origam-alert': ALERT_C,
    // Lot D (#1649) : Layout & Structure + Navigation
    'origam-divider': { color: 'var(--origam-color__border---default)' },
    'origam-drawer': { ...PAPER_SURFACE, bgColor: RAISED },
    'origam-system-bar': { ...PAPER_SURFACE, bgColor: RAISED },
    'origam-tabs': { variant: 'underline', color: 'primary' },
    // Pagination : pas d'IRoundedProps (#1745) ni de canal « page active » (#1658) — filet seul, coins laissés au DS
    'origam-pagination': { elevation: 'none', border: true, borderColor: HAIRLINE },
    'origam-stepper': { ...PAPER_SURFACE, bgColor: RAISED },
    'origam-bottom-nav': { ...PAPER_SURFACE, bgColor: RAISED },
    // Media (#1649 lot F) : le lecteur vidéo reste noir (média), le lecteur audio est une surface du flux.
    'origam-video': PAPER_SURFACE,
    'origam-audio': { ...PAPER_SURFACE, bgColor: RAISED },
    ...Object.fromEntries(CHART_KEYS.map(k => [k, CHART])),
    'origam-chart-heatmap': { ...CHART, colorRange: CHART_HEAT }
}

// Tier 3, faute de prop (en attendant #1656) : bandeau d'en-tête du Code et de la Table.
const cssVars = {
    '--origam-code__header---background-color': 'transparent',
    '--origam-table__header-cell---background-color': 'transparent'
}

export const ensoLightTheme: IOrigamTheme = {
    ...baseLight,
    name: 'enso',
    label: 'Enso',
    // `--origam-radius---btn` : token du site (_shared.css le lit en :root:root) ; sans lui le bouton retombe à 10px
    vars: { ...baseLight.vars, rounded: { ...baseLight.vars?.rounded, btn: '12px' } },
    components: { ...baseLight.components, ...components },
    cssVars: { ...cssVars, '--origam-btn---border-color': '#171717' } // #1488, repris d'origam.theme.ts
}

export const ensoDarkTheme: IOrigamTheme = {
    ...baseDark,
    name: 'enso',
    label: 'Enso',
    vars: { ...baseDark.vars, rounded: { ...baseDark.vars?.rounded, btn: '12px' } },
    components: { ...baseDark.components, ...components },
    cssVars: { ...cssVars, '--origam-btn---border-color': '#fafafa' }
}

export const ensoThemes = [ensoLightTheme, ensoDarkTheme]
