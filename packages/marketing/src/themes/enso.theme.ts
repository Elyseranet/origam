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

// Alert, direction A (#1649 lot A) : teintée par statut via la prop `tonal` (#1744) — fond bgSubtle, texte
// fgSubtle, filet au ton du statut. AUCUNE cssVar, et pas de `borderColor` : il écraserait le filet tonal.
const ALERT_TONAL = { tonal: true, rounded: 'lg', elevation: 'none', border: true }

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
// Data Visualization : surface à plat sur papier relevé (#1649, lot C). Le filet attend IBorderProps sur Chart (#1745).
// Posé sur chaque famille rendue seule par sa fiche : <origam-chart> ne couvre que ce qu'il dispatche.
const CHART_SURFACE = { rounded: 'lg', elevation: 'none', bgColor: RAISED }

const components = {
    // global : volontairement VIDE (#1523)
    'origam-card': { ...PAPER_SURFACE, bgColor: RAISED },
    'origam-sheet': PAPER_SURFACE,
    'origam-code': PAPER_SURFACE,
    'origam-qr-code': { rounded: 'lg', border: true },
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
    // Form & Input (#1649 lot B) : boutons, contrôles de sélection et champs hors famille texte
    'origam-btn': { variant: 'tonal', rounded: 'lg', elevation: 'none' }, // le défaut du DS (variant text, élevation du token) ne suit pas le langage enso : à plat, tonal, 12 px
    'origam-checkbox': { color: 'primary' },
    'origam-radio': { color: 'primary' },
    // origam-switch : pas de `color` tant que #1661 est ouvert — la piste active reste grise, le pouce violet y tombe à 1,14:1 (< 3:1, mesuré clair et sombre)
    'origam-slider-field': { color: 'primary' },
    'origam-file-field': { rounded: 'lg' },
    'origam-otp-input-field': { variant: 'outlined', rounded: 'lg' },
    'origam-color-picker-field': { variant: 'outlined', rounded: 'lg' },
    'origam-date-picker-field': { variant: 'outlined', rounded: 'lg' },
    'origam-progress-linear': { color: 'primary', rounded: true },
    // Lot A (#1649) : Feedback & Status. Le Snackbar flotte (ombre lg) ; sa teinte par statut passe par `tonal`.
    'origam-alert': ALERT_TONAL,
    'origam-snackbar': { tonal: true, rounded: 'lg', elevation: 'lg' },
    // pas de `rounded` : il écraserait le rond de la variante `circular` (mesuré : un carré de 12 px)
    'origam-skeleton': { bgColor: 'var(--origam-color__surface---overlay)' },
    'origam-empty-state': { iconColor: 'primary' },
    // --- lot E (#1649) : Overlay & Surface, Typography, Utilities ---
    // Dialog : surface FLOTTANTE (ombre lg) ; les props passent par la carte qu'il enveloppe.
    'origam-dialog': { ...PAPER_SURFACE, bgColor: RAISED, elevation: 'lg' },
    'origam-picker': { bgColor: RAISED }, // le reste attend #1745
    'origam-blockquote': { rounded: 'lg' },
    // Data Display (#1649, lot C)
    'origam-avatar': { bgColor: 'var(--origam-color__surface---overlay)', color: 'var(--origam-color__action--primary---fgSubtle)' },
    'origam-chip': { borderColor: 'var(--origam-color__border---default)' }, // la bordure par intention relève de #1744
    'origam-code-group': PAPER_SURFACE,
    'origam-calendar': PAPER_SURFACE, // pas de bgColor : sur Calendar il ne peint que la bande d'en-tête, pas la surface (manque DS)
    'origam-data-list': { ...PAPER_SURFACE, bgColor: 'transparent' }, // mesuré : filet à l'encre (border: true sans borderColor) -> border.subtle
    'origam-data-table': PAPER_SURFACE,
    'origam-carousel': { rounded: 'lg', elevation: 'none' },
    'origam-timeline': { color: 'primary' }, // explicite : inobservable sur la fiche (aperçu sans items, #1746), et déjà le défaut du composant
    'origam-treeview': { color: 'primary', bgColor: 'transparent' },
    // Data Visualization (#1649, lot C)
    'origam-chart': CHART_SURFACE,
    'origam-chart-bullet': CHART_SURFACE,
    'origam-chart-box-plot': CHART_SURFACE,
    'origam-chart-candlestick': CHART_SURFACE,
    'origam-chart-cartesian': CHART_SURFACE,
    'origam-chart-gauge': CHART_SURFACE,
    'origam-chart-honeycomb': CHART_SURFACE,
    'origam-chart-map': CHART_SURFACE,
    'origam-chart-pareto': CHART_SURFACE,
    'origam-chart-pictorial': CHART_SURFACE,
    'origam-chart-polar': CHART_SURFACE,
    'origam-chart-polar-bar': CHART_SURFACE,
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
    // Palette enso pastel (#1649) : chaque famille garde la surface du lot C, puis reçoit ses couleurs.
    ...Object.fromEntries(CHART_KEYS.map(k => [k, { ...CHART_SURFACE, ...CHART }])),
    'origam-chart-heatmap': { ...CHART_SURFACE, ...CHART, colorRange: CHART_HEAT }
}

// Watermark : le motif est un SVG en data-URI, où `var()` ne se résout pas : encre en valeur, par mode.
const watermark = (theme: IOrigamTheme) => ({ 'origam-watermark': { color: theme.vars?.color?.text?.primary, opacity: 0.06 } })

// Tier 3, faute de prop (en attendant #1656) : bandeau d'en-tête du Code et de la Table.
const cssVars = {
    '--origam-code__header---background-color': 'transparent',
    '--origam-table__header-cell---background-color': 'transparent',
    // `elevation: 'none'` (Btn ci-dessus) émet `var(--origam-shadow---none)` = `0 0 0 0 transparent`, quand la
    // feuille du variant pose `none` : la valeur calculée change au montage et lance une transition box-shadow
    // par bouton. Sur un index de 458 tuiles, chaque appel `getAnimations()` de v-contrast les parcourt toutes
    // et la page gèle. Le mot-clé, au rendu identique, supprime la transition (le DS n'a pas de prop pour l'émettre).
    '--origam-shadow---none': 'none'
}

export const ensoLightTheme: IOrigamTheme = {
    ...baseLight,
    name: 'enso',
    label: 'Enso',
    // `--origam-radius---btn` : token du site, lu par le déclencheur de recherche de l'en-tête et la page des directives (le bouton, lui, suit `--origam-btn---border-radius` du DS : 12px)
    vars: { ...baseLight.vars, rounded: { ...baseLight.vars?.rounded, btn: '12px' } },
    components: { ...baseLight.components, ...components, ...watermark(baseLight) },
    cssVars: { ...cssVars, '--origam-btn---border-color': '#171717' } // #1488, repris d'origam.theme.ts
}

export const ensoDarkTheme: IOrigamTheme = {
    ...baseDark,
    name: 'enso',
    label: 'Enso',
    vars: { ...baseDark.vars, rounded: { ...baseDark.vars?.rounded, btn: '12px' } },
    components: { ...baseDark.components, ...components, ...watermark(baseDark) },
    cssVars: { ...cssVars, '--origam-btn---border-color': '#fafafa' }
}

export const ensoThemes = [ensoLightTheme, ensoDarkTheme]
